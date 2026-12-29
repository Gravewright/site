"""Original Moonfall campaign, seeded through the host's native data schemas."""
from copy import deepcopy
from io import BytesIO
from pathlib import Path
from uuid import uuid4
import os
from django.core.files.base import ContentFile, File
from django.db import transaction
from PIL import Image


def face(art):
    """A token is round: a wide portrait is cut to a square around the face."""
    picture = Image.open(BytesIO(art))
    if picture.width == picture.height:
        return art
    side = round(picture.height * .61)
    left = round(picture.width * .585)
    result = BytesIO()
    picture.crop((left, 0, left + side, side)).save(result, 'PNG')
    return result.getvalue()


def document(*paragraphs):
    return {'format': 'gw-journal-doc-v1', 'version': 1, 'doc': {
        'type': 'doc', 'content': [{'type': 'paragraph', 'content': [
            {'type': 'text', 'text': text}]} for text in paragraphs]}}


# Cells of the isle, one run per line of hexagons: line, first and last hexagon.
ISLE_REGIONS = [
    ('Eastwood', '#4f8a4b', 2, [[7, 18, 18], [8, 17, 20], [9, 15, 18], [10, 15, 17], [11, 15, 15]]),
    ('Ashwood', '#5b7f3f', 2, [[4, 7, 7], [5, 1, 1], [5, 6, 6], [6, 0, 5], [7, -1, 4], [8, -2, 0], [9, -1, -1]]),
    ('Stoneback Mountains', '#a39a92', 3, [[4, 11, 11], [5, 10, 11], [6, 10, 12], [7, 10, 13], [8, 11, 13], [9, 11, 12], [9, 14, 14], [10, 11, 14], [11, 12, 14], [12, 12, 12]]),
    ('Tawny Downs', '#b09a55', 1.5, [[8, 10, 10], [9, 9, 10], [10, 5, 6], [10, 10, 10], [11, 4, 9], [12, 3, 7], [13, -1, 6], [14, -2, 5], [15, -3, -1]]),
    # A cost of zero cannot be crossed.
    ('The Still Sea', '#3d6a96', 0, [[0, 0, 10], [0, 12, 15], [0, 17, 25], [1, 0, 8], [1, 11, 13], [1, 17, 24], [2, -1, 8], [2, 13, 13], [2, 17, 17], [2, 19, 24], [3, -1, -1], [3, 1, 4], [3, 16, 16], [3, 18, 23], [4, -2, -1], [4, 4, 5], [4, 16, 16], [4, 20, 23], [5, -2, -2], [5, 3, 4], [5, 19, 22], [6, -3, -2], [6, 15, 15], [6, 20, 22], [7, -3, -3], [7, 7, 8], [7, 14, 14], [7, 20, 21], [8, -4, -4], [8, 7, 9], [8, 14, 14], [8, 21, 21], [9, 5, 8], [9, 13, 13], [9, 20, 20], [10, -2, -2], [10, 7, 9], [10, 19, 20], [11, -3, -2], [11, 17, 19], [12, -6, -6], [12, -3, -2], [12, 8, 8], [12, 17, 19], [13, -6, -3], [13, 14, 18], [14, -7, -3], [14, 7, 7], [14, 14, 18], [15, -7, -4], [15, 5, 7], [15, 13, 17], [16, -8, -2], [16, 5, 5], [16, 13, 17], [17, -8, 0], [17, 2, 4], [17, 12, 16], [18, -9, 6], [18, 12, 16], [19, -9, 15]]),
]


def create_isle(campaign, member, abbey, traveller, road, tile_scene):
    """The hexagonal map around the abbey, with places, exploration and a journey to continue."""
    from gravewright.maps import hexcrawl, travel
    from gravewright.maps.models import Scene, SceneState
    from gravewright.maps.services import DEFAULTS
    from gravewright.tokens.models import Token

    isle = Scene.objects.create(campaign=campaign, name='Isle of Lanterns', width=1820, height=1260,
        settings={**deepcopy(DEFAULTS), 'gridType':'hex-vertical', 'gridSize':70, 'gridOpacity':0.25,
                  'gridColor':'#ffffff'})
    tile_scene(isle, 'moonfall-isle-map.png')
    SceneState.objects.create(scene=isle)
    for name, color, cost, cells in ISLE_REGIONS:
        region = hexcrawl.apply(isle, member, {'op':'region-create','name':name,'color':color,'cells':cells})['region']
        hexcrawl.apply(isle, member, {'op':'region-update','regionId':region['id'],'version':region['version'],
            'cost':cost,'shown':True})
    places = [
        (17, 9, 'Moonfall Abbey', 'The lanterns can be seen from the shore. Open the map to walk through the southern gate.', 'The abbey'),
        (10, 12, 'Harrow’s Rest', 'The last inn before the forest. Seraphina left the letter here for one night.', None),
        (6, 8, 'The drowned chapel', 'At low tide its bell answers the one beneath the abbey.', None),
    ]
    for q, r, name, notes, point in places:
        hexcrawl.apply(isle, member, {'op':'place-save','q':q,'r':r,'version':0,'name':name,'notes':notes,'shown':True,
            'points':[{'name':point,'shown':True,'sceneId':str(abbey.pk)}] if point else []})
    # The abbey is a map inside the isle: the trail above the board moves between them.
    abbey.parent = isle
    abbey.save(update_fields=['parent'])
    x, y = travel._stand(isle, 1, (12, 13))
    party = Token.objects.create(scene=isle, actor=traveller, grid_x=x, grid_y=y, appearance={'nameDisplay':'always'})
    travel.apply(isle, member, {'op':'configure','enabled':True,'pace':4,'tokenId':str(party.pk),
        'table':str(road.pk),'chance':20})
    return isle


@transaction.atomic
def create():
    from django.utils import timezone
    from gravewright.accounts.models import User, UserPreference
    from gravewright.campaigns.models import Campaign, Membership, Onboarding
    from gravewright.maps.models import Scene, Tile, Broadcast, SceneState, SceneNavigation, SceneObject
    from gravewright.maps.services import DEFAULTS
    from gravewright.maps.objects import wall, light
    from gravewright.maps.tiling import generate_pyramid
    from gravewright.actors.models import Actor, Asset
    from gravewright.campaigns.systems import normalize_actor
    from gravewright.tokens.models import Token
    from gravewright.journals.models import Journal
    from gravewright.journals.data import normalize_data_for
    from gravewright.table.models import ProgressClock, ProgressClue

    user = User.objects.create_user('moonfall@demo.invalid', name='Moonfall Guide', role='owner')
    campaign = Campaign.objects.create(owner=user, name='Moonfall Vigil', system='',
        description='The lanterns still burn. Explore Moonfall Abbey with Seraphina Vale and Bram Ironwood.')
    from gravewright.modules.packages import host
    engine = host()
    package = engine.install_local(Path('/host/seed/translator.zip').read_bytes(), expected_type='module')
    engine.configure(campaign.pk, {package['id']:package['version']}, {}, '0')
    UserPreference.objects.update_or_create(user=user, defaults={'locale':os.environ.get('GRAVEWRIGHT_BROWSER_LOCALE','en')})
    member = Membership.objects.create(campaign=campaign, user=user, role='gm')
    Onboarding.objects.create(membership=member, dismissed=True, player_shown_at=timezone.now())
    scene = Scene.objects.create(campaign=campaign, name='Moonfall Abbey', width=1672, height=941,
        settings={**deepcopy(DEFAULTS), 'gridSize':70, 'gridVisible':False})
    def tile_scene(target, filename):
        def tile(lod, x, y, content):
            row = Tile(scene=target, lod=lod, x=x, y=y)
            row.file.save(f'{target.pk}-{lod}-{x}-{y}.webp', content, save=False)
            row.byte_size = content.size
            row.save()
        with open('/host/seed/' + filename, 'rb') as incoming:
            _, _, target.max_lod = generate_pyramid(File(incoming), tile)
        target.save()
    tile_scene(scene, 'moonfall-abbey-map.png')
    Broadcast.objects.create(campaign=campaign, scene=scene)
    SceneNavigation.objects.create(membership=member, scene=scene)
    SceneState.objects.create(scene=scene, lighting={'mode':'dynamic','darkness':0.16,'lights_out':True})
    for name, x, y in [('Gate lantern',895,652),('Archive lantern',385,276),('Moonwell',835,440),('Vigil flame',835,160)]:
        SceneObject.objects.create(scene=scene, kind='lights', data=light({
            'name':name,'x':x,'y':y,'bright_radius':0.6,'dim_radius':2.5,'intensity':0.4,
            'color':'#b9d7ff' if name=='Moonwell' else '#ffd8a8',
            'animation':'pulse' if name=='Moonwell' else 'candle'}))
    for name, coords, kind in [
        ('South gate',(786,635,882,635),'door'),
        ('West gate wall',(630,635,786,635),'wall'),
        ('East gate wall',(882,635,1045,635),'wall'),
        ('Archive door',(385,275,385,350),'door'),
    ]:
        SceneObject.objects.create(scene=scene, kind='walls', data=wall({
            'name':name,'kind':kind, **dict(zip(('x1','y1','x2','y2'),coords))}))

    records = [
        ('Seraphina Vale','seraphina-vale.png',11,11,12,8,
         'A lantern keeper following a trail of blue ash. She carries a brass lantern and a letter addressed to someone who vanished a century ago.'),
        ('Bram Ironwood','bram-ironwood.png',12,9,18,6,
         'A patient trail warden who knows every bridge in this valley. He carries rope, chalk and the iron key his grandmother asked him to return.'),
        ('Abbey Sentinel','abbey-sentinel.png',11,3,24,10,
         'An ancient guardian bound to protect travellers. The sentinel has forgotten the words that end its watch; it remembers every person it failed to save.'),
    ]
    actors = {}
    for name, filename, x, y, vitality, resolve, biography in records:
        actor = Actor.objects.create(campaign=campaign, name=name, data={})
        for kind in ('portrait','token'):
            asset = Asset(campaign=campaign, actor=actor, kind=kind, name=filename)
            art = Path('/host/seed',filename).read_bytes()
            asset.file.save(filename, ContentFile(face(art) if kind == 'token' else art))
        pdf = Asset(campaign=campaign, actor=actor, kind='pdf', name='Moonfall expedition record.pdf')
        pdf.file.save('moonfall-record.pdf',ContentFile(Path('/host/seed/moonfall-record.pdf').read_bytes()))
        data = normalize_actor('', {})
        data.update(bio=biography, notes='Open the Moonfall field guide in Journals to begin. These values are original demonstration counters, independent of an RPG ruleset.')
        data['pdf']['asset'] = str(pdf.pk)
        data['pdf']['manualFields'] = []
        for label, value, rect, field_type, binding in [
            ('Name', name, (44,110,498,28), 'text', None),
            ('Vitality', vitality, (44,210,138,28), 'number', 'bar1Value'),
            ('Resolve', resolve, (334,210,138,28), 'number', 'bar2Value'),
            ('Supplies', 3, (44,310,138,28), 'number', None),
            ('Expedition notes', biography, (44,440,498,220), 'multiline', None),
        ]:
            identifier = uuid4()
            key = 'manual_' + identifier.hex
            px, py, width, height = rect
            data['pdf']['manualFields'].append({'id':str(identifier),'source':'asset:'+str(pdf.pk),
                'page':1,'type':field_type,'name':label,'x':px/595,'y':py/842,'width':width/595,'height':height/842})
            data['fields'][key] = value
            if binding: data['token']['bars'][binding] = key
        data['bars'] = {'bar_1':{'value':vitality,'max':vitality},'bar_2':{'value':resolve,'max':resolve}}
        actor.data = normalize_actor('', data)
        actor.save()
        actors[name] = actor
        Token.objects.create(scene=scene, actor=actor, grid_x=x, grid_y=y,
            appearance={'nameDisplay':'always'}, vision_enabled=True, vision_range=12)

    def journal(title, kind, data, visibility='shared'):
        return Journal.objects.create(campaign=campaign, creator=user, title=title,
            visibility=visibility, type=kind, data=normalize_data_for(kind, data))
    pages = [
        ('start','Start here',
         'Moonfall Abbey should have been dark for a hundred years. Tonight four lanterns burn, and a bell beneath the stones rings once for each traveller crossing the bridge.',
         'You control the whole table. Move Seraphina and Bram through the southern gate, open their sheets by double-clicking their tokens, and keep discoveries in this journal. Open Chat to roll /r 1d20. Panels contains the Lantern Watch clock and the Trail to the archive clue.',
         'This is an open scenario: explore, edit the scene, create a character, draw, or use the Map Builder. Your changes belong to this browser.'),
        ('gate','1 · The southern gate',
         'An iron latch bears two handprints: one human, one far too large. Bram’s key fits, but the gate is already unlocked. Open its native door control to enter.',
         'Inside lies a broken lantern with fresh blue ash. Advance Trail to the archive by one segment. If you want uncertainty, roll a die in Chat: on 10 or more, notice footprints leading west; otherwise the bell rings and Lantern Watch advances once.'),
        ('well','2 · The moonwell',
         'The fountain reflects a night sky that is not overhead. Touching the water reveals a procession of travellers carrying lanterns toward the western archive.',
         'A voice asks: “What would you carry through the dark for a stranger?” Write the answer in your expedition notes. A sincere answer reveals the inscription: THE WATCH ENDS WHEN THE LAST LIGHT IS SHARED. Advance the clue once.'),
        ('archive','3 · The western archive',
         'Beyond the archive door, shelves lean over a desk scattered with water-stained names. One entry is in Bram’s grandmother’s handwriting. The sentinel guarded a refuge, never a prison.',
         'Search the ledger and advance the clue to complete. The final page says the guardian may rest when someone willingly takes a lantern beyond the abbey. Keep the page as a journal handout, or write your own discovery beside it.'),
        ('sentinel','4 · The last watch',
         'At the northern altar the Abbey Sentinel asks who has come to relieve it. It responds to honesty, not passwords. Share the archive discovery, offer your lantern, or challenge its oath.',
         'If you offer to guide the next lost traveller, the sentinel kneels and the eastern crypt opens. Complete Lantern Watch and mark the quest completed. If you choose confrontation, add the characters to native Combat and try initiative, token bars and rolls; decide the outcome together.'),
        ('ending','5 · Beyond the abbey',
         'At dawn one lantern remains at the gate. Its light is warm. The guardian’s stone handprint is gone, replaced by two fresh marks in chalk.',
         'Choose what your company leaves behind: a repaired bridge, a page in the ledger, or a promise. Record it here. The next visitor’s campaign begins independently; this ending stays with you.'),
    ]
    guide = journal('Moonfall · Field guide','diary',{
        'content':document('The lanterns still burn. Begin with Start here, then explore the abbey in any order.'),
        'sections':[{'id':key,'title':title,'sortOrder':i*10,'content':document(*text)}
                    for i,(key,title,*text) in enumerate(pages)],
        'gm':{'notes':document('The sentinel is a potential ally. A full Lantern Watch means dawn arrives, not an automatic loss. Let the company’s choices change the abbey.')}})
    from gravewright.maps.journal_pins import apply as pin
    environment = SceneState.objects.get(scene=scene)
    for page, x, y in [('start',750,770),('well',835,440),('archive',310,275),('sentinel',835,165)]:
        pin(scene, member, environment, 'create', {'journalId':str(guide.pk),
            'pageId':page,'x':x,'y':y,'public':True})
    journal('Relieve the last watch','quest',{'status':'active',
        'public':{'summary':'Discover why the abbey lanterns still burn and release the guardian from its vigil.',
                  'location':'Moonfall Abbey','giver':'A letter carried by Seraphina',
                  'description':document('Follow the blue ash, read the ledger, and decide who will carry the next light.')},
        'objectives':[{'id':str(i),'text':text,'visibleToPlayers':True} for i,text in enumerate([
            'Enter through the southern gate','Discover the moonwell inscription','Recover the archive ledger','Resolve the sentinel’s vigil'])],
        'rewards':[{'text':'A lantern that stays warm when a traveller needs help.','visibleToPlayers':True}]})
    journal('Whispers of the abbey','roll_table',{'entries':[
        {'id':str(i),'name':name,'weight':1,'result':result} for i,(name,result) in enumerate([
            ('Blue moths','Blue moths gather around the next unopened door.'),
            ('A familiar voice','Someone hears their own name spoken kindly from the well.'),
            ('Fresh footprints','Wet footprints cross a floor untouched by rain.'),
            ('A page returns','A missing ledger page drifts down from the rafters.'),
            ('The bell','The buried bell rings once. Advance Lantern Watch.'),
            ('A small kindness','A dry cloak and a warm cup wait on an empty bench.')])]})
    ProgressClock.objects.create(campaign=campaign, scene=scene, name='Lantern Watch', segments=6,
        value=1, pinned=True, visibility='players', players_can_edit=True,
        description='Dawn approaches. Advance when the bell rings or the company lingers. Fill the clock when the vigil is resolved.')
    ProgressClue.objects.create(campaign=campaign, scene=scene, name='Trail to the archive', segments=3,
        pinned=False, visibility='players', content='Blue ash → moonwell inscription → archive ledger.',
        gm_notes='The ledger reveals how to release the guardian: willingly carry a light for the next lost traveller.')
    road = journal('On the road','roll_table',{'entries':[
        {'id':str(i),'name':name,'weight':1,'result':result} for i,(name,result) in enumerate([
            ('Lantern keepers','Two keepers walk the other way. They ask whether the bell has rung yet.'),
            ('Low fog','Fog covers the path. Everyone hears a different voice calling from it.'),
            ('A broken cart','A cart lies on its side. The horse waits beside it, unharmed.'),
            ('Grey wolves','Wolves follow at a distance until the party lights a fire.'),
            ('Blue ash','A line of blue ash crosses the road and points to the abbey.'),
            ('An empty camp','The fire is still warm and four cups are full.')])]})
    create_isle(campaign, member, scene, actors['Bram Ironwood'], road, tile_scene)
    from gravewright.trade.pins import apply as place_stock
    from gravewright.trade.services import command as trade
    chest = trade(member, 'create', {'kind':'chest','name':'Keeper’s strongbox','money':4800,'currency':'silver','open':True,
        'description':'Forty-eight silver coins and a note: for whoever lights the lanterns after me.'})
    place_stock(scene, member, SceneState.objects.get(scene=scene), 'create', {'stockId':chest['id'],'x':300,'y':360,'size':1})

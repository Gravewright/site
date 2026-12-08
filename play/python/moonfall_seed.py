"""Original Moonfall campaign, seeded through the host's native data schemas."""
from copy import deepcopy
from pathlib import Path
from uuid import uuid4
import os
from django.core.files.base import ContentFile, File
from django.db import transaction


def document(*paragraphs):
    return {'format': 'gw-journal-doc-v1', 'version': 1, 'doc': {
        'type': 'doc', 'content': [{'type': 'paragraph', 'content': [
            {'type': 'text', 'text': text}]} for text in paragraphs]}}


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
        settings={**deepcopy(DEFAULTS), 'gridSize':70, 'gridVisible':False,
                  'initialView':{'x':0,'y':0,'scale':0.75}})
    def tile(lod, x, y, content):
        row = Tile(scene=scene, lod=lod, x=x, y=y)
        row.file.save(f'{scene.pk}-{lod}-{x}-{y}.webp', content, save=False)
        row.byte_size = content.size
        row.save()
    with open('/host/seed/moonfall-abbey-map.png', 'rb') as incoming:
        _, _, scene.max_lod = generate_pyramid(File(incoming), tile)
    scene.save()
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
        ('Seraphina Vale','seraphina-vale.png',11,9,12,8,
         'A lantern keeper following a trail of blue ash. She carries a brass lantern and a letter addressed to someone who vanished a century ago.'),
        ('Bram Ironwood','bram-ironwood.png',12,10,18,6,
         'A patient trail warden who knows every bridge in this valley. He carries rope, chalk and the iron key his grandmother asked him to return.'),
        ('Abbey Sentinel','abbey-sentinel.png',11,3,24,10,
         'An ancient guardian bound to protect travellers. The sentinel has forgotten the words that end its watch; it remembers every person it failed to save.'),
    ]
    for name, filename, x, y, vitality, resolve, biography in records:
        actor = Actor.objects.create(campaign=campaign, name=name, data={})
        for kind in ('portrait','token'):
            asset = Asset(campaign=campaign, actor=actor, kind=kind, name=filename)
            asset.file.save(filename, ContentFile(Path('/host/seed',filename).read_bytes()))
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
        pinned=True, visibility='players', content='Blue ash → moonwell inscription → archive ledger.',
        gm_notes='The ledger reveals how to release the guardian: willingly carry a light for the next lost traveller.')

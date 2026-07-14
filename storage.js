const STORE_KEY='nova-story-room-data-v1', DRAFT_KEY='nova-story-room-draft-v1';let saveTimer=null;
function loadData(){const raw=localStorage.getItem(STORE_KEY);if(!raw){const d=createInitialData();localStorage.setItem(STORE_KEY,JSON.stringify(d));return d}try{return normalizeData(JSON.parse(raw))}catch(e){console.error(e);return createInitialData()}}
function normalizeData(d){d.appName=d.appName||APP_NAME;d.schemaVersion=d.schemaVersion||SCHEMA_VERSION;d.projects=d.projects||[];d.categories=d.categories?.length?d.categories:DEFAULT_CATEGORIES;d.novaImportHistory=d.novaImportHistory||[];d.projects.forEach(p=>{Object.assign(emptyProject(p.title),p);p.settings=p.settings||[];p.settings.forEach(s=>Object.assign(emptySetting(p.id),s));});return d}
function saveData(immediate=false){const run=()=>{try{state.data.updatedAt=now();localStorage.setItem(STORE_KEY,JSON.stringify(state.data));setSaveStatus('保存しました')}catch(e){setSaveStatus('保存に失敗しました')}};setSaveStatus('保存中…');clearTimeout(saveTimer); immediate?run():saveTimer=setTimeout(run,450)}
function backupData(){const id=uid('backup');localStorage.setItem(id,JSON.stringify(state.data));return id}
function saveDraft(key,val){localStorage.setItem(`${DRAFT_KEY}-${key}`,val)}
function loadDraft(key){return localStorage.getItem(`${DRAFT_KEY}-${key}`)||''}
function clearDraft(key){localStorage.removeItem(`${DRAFT_KEY}-${key}`)}
function resetAll(){if(confirm('全データを初期化しますか？')){localStorage.removeItem(STORE_KEY);location.reload()}}

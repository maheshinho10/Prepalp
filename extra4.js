window.STACK_EXTRA4 = {
lessons: [
['mob','mob-apps',[
{id:'mob-arch',title:'App architecture: MVVM and clean layers',
nodes:{ui:[0,1,'UI','Compose · SwiftUI','phone'],vm:[1,1,'ViewModel','holds UI state','gear'],di:[2,0,'DI container','Hilt · Koin','server'],uc:[2,1,'Use case','business rules','doc'],repo:[3,1,'Repository','single source','db'],api:[4,0,'Remote API','network','cloud'],db:[4,2,'Local DB','Room · SwiftData','db']},
edges:[['ui','vm'],['vm','uc'],['uc','repo'],['repo','api'],['repo','db'],['di','vm'],['di','repo']],
steps:[
{t:'Separate the layers',d:'Good apps split into layers: the UI only draws state and sends user events, business rules live in the middle, and data access sits at the bottom. Each layer can change without breaking the others.',hi:['ui','vm','uc','repo'],path:['ui','vm','uc','repo'],w:['UI never calls the network directly.','Dependencies point inward, towards business rules.','This is "clean architecture" in practice.'],n:[['Layers','UI · domain · data'],['Android','MVVM + Compose'],['iOS','MVVM + SwiftUI']]},
{t:'ViewModel and one-way data flow',d:'The ViewModel holds the screen’s state and survives screen rotation. Events go up from the UI, new state flows down. This "unidirectional data flow" makes screens predictable and easy to test.',hi:['ui','vm'],path:['ui','vm','ui'],w:['State down, events up.','Expose immutable state (StateFlow / @Published).','MVI is a stricter version of the same idea.'],n:[['Pattern','MVVM'],['Flow','unidirectional'],['Variant','MVI']],lang:'Kotlin',c:`class CartViewModel(private val repo: CartRepository) : ViewModel() {
    private val _state = MutableStateFlow(CartState())
    val state: StateFlow<CartState> = _state      // UI observes this

    fun onAddClicked(item: Item) = viewModelScope.launch {
        repo.add(item)
        _state.update { it.copy(count = it.count + 1) }
    }
}`},
{t:'Repository: one source of truth',d:'The repository hides where data comes from. It serves cached data from the local database instantly, refreshes from the API in the background, and the UI only ever reads the local copy.',hi:['repo','api','db'],path:['vm','uc','repo','api','repo','db'],w:['Offline-first: local DB is the truth.','Network results are saved, then shown.','Easy to swap a fake in tests.'],n:[['Pattern','repository'],['Cache','local DB'],['Benefit','offline support']]},
{t:'Dependency injection and testing',d:'Instead of classes creating their own dependencies, a DI container hands them in. In tests you inject fakes, so a ViewModel can be tested without a network or database.',hi:['di','vm','repo'],path:[['di','vm'],['di','repo']],w:['Android: Hilt (Dagger) or Koin.','iOS: protocols + initialiser injection.','Fakes make unit tests fast.'],n:[['Android','Hilt · Koin'],['iOS','protocols'],['Tests','inject fakes']]}
]},
{id:'mob-ui',title:'Declarative UI: Jetpack Compose and SwiftUI',
nodes:{st:[0,1,'State','count = 3','db'],fn:[1,1,'UI function','describes screen','doc'],rc:[2,1,'Recompose','redraw changes','gear'],scr:[3,1,'Screen','what users see','phone'],ev:[3,0,'User event','tap · type','user'],nav:[4,1,'Navigation','screen stack','browser']},
edges:[['st','fn'],['fn','rc'],['rc','scr'],['scr','ev'],['ev','st'],['scr','nav']],
steps:[
{t:'UI as a function of state',d:'Modern Android (Jetpack Compose) and iOS (SwiftUI) both describe the screen as a function of state, instead of changing views by hand. Give it the same state and you get the same screen.',hi:['st','fn'],path:['st','fn'],w:['Declarative: describe what, not how.','Compose = Kotlin, SwiftUI = Swift.','Replaces XML layouts and UIKit storyboards for new code.'],n:[['Android','Jetpack Compose'],['iOS','SwiftUI'],['Style','declarative']],lang:'Kotlin (Compose)',c:`@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Added $count items")
    }
}
// SwiftUI: @State var count = 0
//          Button("Added \\(count) items") { count += 1 }`},
{t:'State changes redraw only what changed',d:'When state changes, the framework re-runs the affected UI functions (recomposition in Compose, body re-evaluation in SwiftUI) and updates only the parts that differ.',hi:['fn','rc','scr'],path:['st','fn','rc','scr'],w:['Keep UI functions fast and side-effect free.','Hoist state up so it can be shared and tested.','Stable data types avoid needless redraws.'],n:[['Compose','recomposition'],['SwiftUI','body update'],['Rule','no side effects']]},
{t:'Events flow back to state',d:'A tap creates an event, the ViewModel updates the state, and the screen redraws. The UI never changes itself directly, which removes a whole class of "out of sync" bugs.',hi:['scr','ev','st'],path:['scr','ev','st'],w:['UI emits events; ViewModel owns state.','Side effects in LaunchedEffect / .task.','Same loop as React’s state updates.'],n:[['Loop','event → state → UI'],['Effects','LaunchedEffect · .task'],['Like','React']]},
{t:'Lists, navigation and design systems',d:'Use lazy lists that only render visible rows, a navigation component for the screen stack, and the platform design system so the app feels native: Material 3 on Android, Human Interface Guidelines on iOS.',hi:['nav','scr'],path:['scr','nav'],w:['LazyColumn / List render visible rows only.','Navigation Compose / NavigationStack.','Follow platform conventions users expect.'],n:[['Lists','LazyColumn · List'],['Nav','NavHost · NavigationStack'],['Design','Material 3 · HIG']]}
]}]],
['mob','mob-store',[
{id:'mob-android',title:'Releasing on Android: Google Play',
nodes:{code:[0,1,'App code','Gradle build','doc'],sign:[1,1,'Signing','upload key','lock'],aab:[2,1,'App Bundle','.aab file','server'],int:[3,0,'Internal test','up to 100 testers','user'],cl:[3,1,'Closed · open','beta testers','user'],prod:[4,1,'Production','staged rollout','cloud'],vit:[4,2,'Android vitals','crashes · ANRs','doc']},
edges:[['code','sign'],['sign','aab'],['aab','int'],['aab','cl'],['int','prod'],['cl','prod'],['prod','vit']],
steps:[
{t:'Build and sign an App Bundle',d:'Google Play expects an Android App Bundle (.aab); Play builds optimised APKs for each device. With Play App Signing, Google keeps the app signing key and you sign uploads with a separate upload key. Every release needs a higher versionCode.',hi:['code','sign','aab'],path:['code','sign','aab'],w:['Keep the upload key safe (and backed up).','versionCode must always increase.','Automate with Gradle + fastlane or CI.'],n:[['Format','.aab'],['Signing','Play App Signing'],['Version','versionCode ↑']],lang:'Kotlin (Gradle)',c:`android {
    defaultConfig {
        applicationId = "com.example.preplab"
        versionCode = 42          // must increase every upload
        versionName = "2.3.0"     // what users see
    }
}
// ./gradlew bundleRelease  →  app-release.aab`},
{t:'Use the testing tracks',d:'Play has an internal testing track (up to 100 testers, available within minutes), closed testing for invited groups, and open testing anyone can join. Promote the same build from track to track. New personal developer accounts must also run a closed test before publishing to production; check the current rules in Play Console.',hi:['int','cl'],path:[['aab','int'],['aab','cl']],w:['Internal: fast checks by your team.','Closed: invited beta users.','Open: public beta listing.'],n:[['Internal','≤100 testers'],['Closed','invite list'],['Open','anyone can join']]},
{t:'Staged rollout to production',d:'Release an update to a percentage of users, for example 1% → 5% → 20% → 50% → 100%. Users are picked at random and the percentage only rises when you raise it. Staged rollouts work for updates, not the very first release.',hi:['prod'],path:['cl','prod'],w:['Start small; increase as metrics stay healthy.','You can limit a rollout to certain countries.','Halt the rollout if something looks wrong.'],n:[['Typical start','1–5%'],['Increase','manual'],['First release','no staging']]},
{t:'Watch vitals, halt and fix forward',d:'Android vitals in Play Console tracks crash rate and ANRs (app not responding). If numbers jump, halt the rollout so no new users get it. You cannot roll a version back; ship a fixed build with a higher versionCode. The In-App Updates API can prompt users to update.',hi:['prod','vit'],path:['prod','vit'],w:['Halt stops new installs of that version.','Fix forward: new build, higher versionCode.','In-app updates: flexible or immediate.'],n:[['Watch','crash · ANR rate'],['Problem','halt rollout'],['Fix','new build']]}
]},
{id:'mob-ios',title:'Releasing on iOS: App Store Connect',
nodes:{xc:[0,1,'Xcode archive','build number','doc'],cert:[1,1,'Signing','cert + profile','lock'],asc:[2,1,'Store Connect','upload · metadata','cloud'],tf:[3,0,'TestFlight','internal · external','user'],rev:[3,2,'App Review','guideline check','lock'],ph:[4,1,'Phased release','7 days','cloud']},
edges:[['xc','cert'],['cert','asc'],['asc','tf'],['asc','rev'],['tf','rev'],['rev','ph']],
steps:[
{t:'Sign and upload',d:'You need an Apple Developer Program membership, a distribution certificate and a provisioning profile. Archive the app in Xcode with a new build number and upload it to App Store Connect, or automate it with Xcode Cloud, fastlane or CI.',hi:['xc','cert','asc'],path:['xc','cert','asc'],w:['Build number must increase each upload.','Automatic signing in Xcode helps small teams.','fastlane match shares signing across a team.'],n:[['Account','Apple Developer'],['Signing','cert + profile'],['Automate','Xcode Cloud · fastlane']],lang:'Ruby (fastlane)',c:`lane :beta do
  increment_build_number
  build_app(scheme: "PrepLab")
  upload_to_testflight
end
# fastlane beta`},
{t:'Beta test with TestFlight',d:'Internal testers (up to 100 members of your team) get builds right away. External testers (up to 10,000 by email or public link) need a quick beta review first. TestFlight builds expire after 90 days.',hi:['tf'],path:['asc','tf'],w:['Internal: team, no review.','External: beta review, public link.','Collect screenshots and feedback in the app.'],n:[['Internal','≤100'],['External','≤10,000'],['Build life','90 days']]},
{t:'Pass App Review',d:'Every App Store version is reviewed against Apple’s guidelines: stability, privacy (including the privacy "nutrition label"), payments and content. Most reviews finish within a day or two; for critical bug fixes you can request an expedited review.',hi:['rev'],path:['tf','rev'],w:['Explain why you need each permission.','Provide a demo login for reviewers.','Digital goods usually need in-app purchase.'],n:[['Typical time','~1–2 days'],['Urgent','expedited review'],['Must have','privacy details']]},
{t:'Phased release over 7 days',d:'Phased release gives the update to users with automatic updates turned on over 7 days: 1%, 2%, 5%, 10%, 20%, 50%, then 100%. Anyone can still update manually from the store. You can pause it or release to everyone at once. There is no rollback: ship a fixed version.',hi:['ph'],path:['rev','ph'],w:['Pause if crash reports spike.','Release to all early if things look good.','Fix forward with a new build.'],n:[['Duration','7 days'],['Day 1','1%'],['Rollback','not possible']]}
]},
{id:'mob-ota',title:'After release: updates, flags and rollbacks',
nodes:{app:[0,1,'App v2.3','on users’ phones','phone'],cfg:[2,0,'Remote config','flags · min version','gear'],api:[2,1,'Backend API','versioned','server'],ota:[2,2,'OTA update','JS bundle only','cloud'],crash:[4,0,'Crash reports','Crashlytics · Sentry','doc'],store:[4,2,'Store update','new binary','cloud']},
edges:[['app','cfg'],['app','api'],['app','ota'],['app','crash'],['store','app']],
steps:[
{t:'Old versions live for months',d:'Unlike a website, you cannot force every phone onto the latest version, and you cannot roll back a store release. Your backend must keep supporting older app versions, so version your API and avoid breaking changes.',hi:['app','api'],path:['app','api'],w:['Many versions are in use at once.','Version the API (/v1, /v2) or add fields only.','Send the app version in every request.'],n:[['Rollback','not possible'],['API','backward compatible'],['Header','app version']]},
{t:'Remote config and forced updates',d:'Remote config lets you switch features off instantly without a release, and set a minimum supported version. If the installed app is older, show an "Update required" screen that links to the store.',hi:['cfg'],path:['app','cfg'],w:['Kill switch for broken features.','Minimum version for critical fixes.','Tools: Firebase Remote Config, LaunchDarkly.'],n:[['Flags','instant on/off'],['Min version','force update'],['Tools','Remote Config']],lang:'JSON',c:`{
  "min_supported_version": "2.1.0",
  "features": {
    "new_checkout": false,
    "ai_tutor": true
  }
}`},
{t:'Over-the-air updates',d:'React Native and Expo apps can push JavaScript and asset changes over the air (for example with EAS Update) without store review. Native code changes still need a store release, and store rules limit what OTA updates may change.',hi:['ota'],path:['app','ota'],w:['Great for quick JS bug fixes.','Native changes → new store build.','Stay within store policies.'],n:[['Updates','JS · assets'],['Tool','EAS Update'],['Not for','native code']]},
{t:'Monitor and nudge users',d:'Crash reporting (Firebase Crashlytics, Sentry) tracks crash-free users per version. On Android, the In-App Updates API prompts users to update; on iOS, show a prompt that opens the App Store page.',hi:['crash','store'],path:[['app','crash'],['store','app']],w:['Target 99%+ crash-free users.','Compare crash rate by version.','Prompt updates for important fixes.'],n:[['Metric','crash-free users'],['Android','In-App Updates'],['iOS','store link prompt']]}
]}]],
['ml','ml-pandas',[
{id:'ml-stats',title:'Statistics for data science',
nodes:{data:[0,1,'Sample','1,000 users','doc'],desc:[1,0,'Describe','mean · median','doc'],dist:[1,2,'Distribution','normal · skewed','doc'],hyp:[2,1,'Hypothesis','A vs B','gear'],p:[3,1,'p-value','chance result?','gear'],dec:[4,1,'Decision','ship or not','user']},
edges:[['data','desc'],['data','dist'],['desc','hyp'],['dist','hyp'],['hyp','p'],['p','dec']],
steps:[
{t:'Describe the data',d:'Start with summaries. The mean is pulled by extreme values; the median is not, which is why median salary is more honest than average salary. Standard deviation and percentiles describe spread.',hi:['data','desc'],path:['data','desc'],w:['Skewed data → prefer the median.','Percentiles: p50, p90, p99.','Always look at a histogram too.'],n:[['Centre','mean · median'],['Spread','std dev'],['Tails','p90 · p99']],lang:'Python',c:`df["salary"].describe()      # count, mean, std, min, quartiles, max
df["salary"].median()
df["salary"].quantile([0.5, 0.9, 0.99])`},
{t:'Distributions and outliers',d:'Many measurements roughly follow a normal (bell) curve, but money, website traffic and wait times are usually skewed. Outliers can be data errors or your most important customers: investigate before removing.',hi:['dist'],path:['data','dist'],w:['Normal: ~68% within 1 std dev.','Log-transform heavily skewed values.','Central limit theorem: averages tend to normal.'],n:[['Bell curve','normal'],['Money','right-skewed'],['Outliers','investigate']]},
{t:'Hypothesis tests and p-values',d:'A test asks: if there were really no difference (the null hypothesis), how surprising is this result? The p-value is that probability. Below 0.05 is the usual threshold, but it is not the chance that your idea is true.',hi:['hyp','p'],path:[['desc','hyp','p'],['dist','hyp']],w:['Null hypothesis: no real difference.','p < 0.05: unlikely to be chance alone.','Statistical ≠ practical significance.'],n:[['Threshold','0.05'],['Tests','t-test · chi-square'],['Watch','effect size']]},
{t:'A/B testing',d:'Show version A to one random group and B to another, measure one main metric, and decide in advance how many users you need. Do not stop early when results look good. And remember: correlation is not causation.',hi:['p','dec'],path:['hyp','p','dec'],w:['Randomise users, not sessions.','Fix sample size before starting.','No peeking and stopping early.'],n:[['Split','random'],['Metric','one primary'],['Trap','peeking']],lang:'Python',c:`from scipy import stats
t, p = stats.ttest_ind(group_a, group_b)
print("significant" if p < 0.05 else "no clear difference")`}
]},
{id:'ml-pipe',title:'Data pipelines and warehouses',
nodes:{src:[0,1,'Sources','apps · APIs · logs','server'],ing:[1,1,'Ingest','batch · stream','queue'],lake:[2,0,'Data lake','raw files','db'],tr:[3,1,'Transform','dbt · Spark','gear'],wh:[2,2,'Warehouse','clean tables','db'],bi:[4,0,'Dashboards','Power BI · Tableau','doc'],mlf:[4,2,'ML features','training data','ai']},
edges:[['src','ing'],['ing','lake'],['lake','tr'],['tr','wh'],['tr','bi'],['wh','mlf']],
steps:[
{t:'ETL and ELT',d:'Data pipelines move data from apps into one place for analysis. Modern teams usually load raw data first and transform it inside the warehouse (ELT), instead of transforming before loading (ETL).',hi:['src','ing','lake'],path:['src','ing','lake'],w:['Extract → Load → Transform.','Keep raw data so you can reprocess.','Cloud warehouses: BigQuery, Snowflake, Redshift.'],n:[['Modern','ELT'],['Raw store','data lake'],['Warehouses','BigQuery · Snowflake']]},
{t:'Batch or streaming',d:'Batch jobs run on a schedule, such as every night, and are orchestrated by tools like Airflow. Streaming processes events continuously with Kafka or similar when you need fresh data within seconds.',hi:['ing'],path:['src','ing'],w:['Batch: simpler, cheaper.','Streaming: real-time dashboards, fraud.','Orchestrators handle retries and dependencies.'],n:[['Batch','Airflow'],['Stream','Kafka'],['Fresh','seconds vs hours']]},
{t:'Model the data',d:'Transformations turn raw tables into clean, documented ones. A star schema has fact tables (events like orders) joined to dimension tables (customers, products, dates). dbt lets you write these as tested SQL models.',hi:['tr','wh'],path:['lake','tr','wh'],w:['Facts: events with numbers.','Dimensions: descriptive attributes.','Test for nulls, duplicates, valid values.'],n:[['Schema','star'],['Tool','dbt'],['Tests','not null · unique']],lang:'SQL (dbt)',c:`-- models/fct_orders.sql
select
    o.id          as order_id,
    o.customer_id,
    date(o.created_at) as order_date,
    o.total
from {{ ref('stg_orders') }} o
where o.status = 'paid'`},
{t:'Serve analytics and ML',d:'Clean tables feed dashboards for business users and feature tables for machine learning. Data quality checks and lineage make sure a broken source does not silently break reports.',hi:['bi','mlf'],path:[['tr','bi'],['wh','mlf']],w:['One source of truth for metrics.','Alert on freshness and volume drops.','Lineage shows what depends on what.'],n:[['BI','Power BI · Tableau'],['ML','feature tables'],['Trust','data quality']]}
]},
{id:'ml-features',title:'Feature engineering and evaluation metrics',
nodes:{raw:[0,1,'Raw columns','city · date · price','doc'],enc:[1,0,'Encoding','one-hot · target','gear'],scale:[1,2,'Scaling','standardise','gear'],feat:[2,1,'Features','model-ready','db'],model:[3,1,'Model','trained','ai'],cm:[4,0,'Confusion matrix','TP · FP · FN · TN','doc'],roc:[4,2,'ROC-AUC','ranking quality','doc']},
edges:[['raw','enc'],['raw','scale'],['enc','feat'],['scale','feat'],['feat','model'],['model','cm'],['model','roc']],
steps:[
{t:'Turn raw data into features',d:'Models need numbers. Dates become day-of-week or "days since signup", categories become one-hot columns, and text becomes counts or embeddings. Good features often matter more than the choice of model.',hi:['raw','enc','feat'],path:['raw','enc','feat'],w:['Domain knowledge creates the best features.','One-hot for small categories.','Target encoding for many categories (carefully).'],n:[['Dates','parts · durations'],['Categories','one-hot'],['Text','counts · embeddings']],lang:'Python',c:`df["signup_dow"] = df["signup_date"].dt.dayofweek
df["days_active"] = (df["last_seen"] - df["signup_date"]).dt.days
df = pd.get_dummies(df, columns=["city"])`},
{t:'Scale without leaking',d:'Fit scalers and encoders on the training data only, then apply them to the test data. A scikit-learn Pipeline enforces this, preventing information from the test set leaking into training.',hi:['scale','feat'],path:['raw','scale','feat'],w:['Fit on train, transform test.','Pipelines prevent leakage.','Tree models rarely need scaling.'],n:[['Rule','fit on train only'],['Tool','Pipeline'],['Trees','no scaling']],lang:'Python',c:`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)          # scaler learns from train only`},
{t:'Read the confusion matrix',d:'For a fraud model, the confusion matrix counts true positives, false positives, false negatives and true negatives. Precision = TP / (TP + FP); recall = TP / (TP + FN). F1 balances the two.',hi:['model','cm'],path:['model','cm'],w:['Precision: how many alerts were real?','Recall: how many frauds did we catch?','Accuracy misleads on imbalanced data.'],n:[['Precision','TP / (TP+FP)'],['Recall','TP / (TP+FN)'],['Balance','F1']]},
{t:'Pick the right metric',d:'ROC-AUC measures how well the model ranks positives above negatives; PR-AUC is better when positives are rare. For numbers, use MAE or RMSE. Above all, choose the metric that matches the business cost of mistakes.',hi:['roc'],path:['model','roc'],w:['Rare positives → PR-AUC.','Regression → MAE / RMSE.','Tune the threshold to business costs.'],n:[['Ranking','ROC-AUC'],['Imbalanced','PR-AUC'],['Regression','MAE · RMSE']]}
]}]],
['ml',null,[
{id:'ml-ops',title:'MLOps: from notebook to production',
nodes:{nb:[0,1,'Notebook','experiments','doc'],track:[1,0,'Experiment log','MLflow · W&B','db'],train:[2,1,'Train pipeline','reproducible','gear'],ci:[2,2,'CI/CD','tests · deploy','cloud'],reg:[3,0,'Model registry','versioned models','db'],serve:[4,1,'Serving','API · batch','server']},
edges:[['nb','track'],['nb','train'],['train','track'],['train','reg'],['reg','serve'],['ci','train'],['ci','serve']],
steps:[
{t:'From notebook to pipeline',d:'Notebooks are great for exploring but hard to repeat. Move the steps into scripts or a pipeline with config files, version the code and data, and make training reproducible with a single command.',hi:['nb','train'],path:['nb','train'],w:['Same data + code + config → same model.','Pin library versions.','Version datasets (e.g. DVC).'],n:[['Goal','reproducible'],['Code','scripts · pipelines'],['Data','versioned']]},
{t:'Track every experiment',d:'Log parameters, metrics and the trained model for every run so you can compare results and reproduce the best one months later.',hi:['track'],path:[['nb','track'],['train','track']],w:['Never lose "the good run" again.','Compare runs side by side.','Tools: MLflow, Weights & Biases.'],n:[['Log','params · metrics · model'],['Tools','MLflow · W&B'],['Benefit','comparable runs']],lang:'Python',c:`import mlflow

with mlflow.start_run():
    mlflow.log_param("max_depth", 8)
    model.fit(X_train, y_train)
    mlflow.log_metric("auc", roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]))
    mlflow.sklearn.log_model(model, "model")`},
{t:'Register and serve',d:'A model registry stores approved model versions with their metrics. Serve them as a batch job (score everything nightly) or an online API (score each request), usually packaged in Docker.',hi:['reg','serve'],path:['train','reg','serve'],w:['Batch: cheap, not real-time.','Online: low latency, more ops work.','Keep the previous version ready for rollback.'],n:[['Registry','versioned models'],['Batch','scheduled'],['Online','API']],lang:'Python (FastAPI)',c:`model = mlflow.pyfunc.load_model("models:/churn/Production")

@app.post("/predict")
def predict(features: Features):
    return {"churn_probability": float(model.predict([features.values()])[0])}`},
{t:'Automate with CI/CD',d:'CI runs tests on data (schema, ranges) and code, retrains on new data, checks the new model beats the current one, and deploys it. Orchestrators such as Airflow or Kubeflow schedule the pipeline.',hi:['ci','train','serve'],path:[['ci','train'],['ci','serve']],w:['Test data, not just code.','Only promote models that beat the baseline.','Automate retraining on a schedule or trigger.'],n:[['Tests','data · model · code'],['Gate','beats current model'],['Schedulers','Airflow · Kubeflow']]}
]},
{id:'ml-monitor',title:'Monitoring models: drift and retraining',
nodes:{live:[0,1,'Live inputs','new data','doc'],model:[1,1,'Model v3','in production','ai'],pred:[2,1,'Predictions','outputs','doc'],drift:[3,0,'Drift check','inputs changed?','gear'],perf:[3,2,'Quality check','labels arrive','gear'],retrain:[4,1,'Retrain','new version','server']},
edges:[['live','model'],['model','pred'],['live','drift'],['pred','drift'],['pred','perf'],['drift','retrain'],['perf','retrain']],
steps:[
{t:'Models decay',d:'A model is trained on the past. Prices change, user behaviour shifts, new products launch, and accuracy quietly drops even though the code never changed. Monitoring catches this.',hi:['live','model','pred'],path:['live','model','pred'],w:['Accuracy can drop silently.','Monitor like any production service.','Log inputs and predictions.'],n:[['Cause','the world changes'],['Symptom','silent errors'],['Fix','monitoring']]},
{t:'Detect data drift',d:'Compare the distribution of live inputs with the training data using measures like PSI or the Kolmogorov–Smirnov test. Concept drift is harder: the same inputs now mean something different.',hi:['drift'],path:[['live','drift'],['pred','drift']],w:['Data drift: inputs change.','Concept drift: relationship changes.','Alert on large shifts in key features.'],n:[['Measures','PSI · KS test'],['Data drift','inputs'],['Concept drift','meaning']]},
{t:'Track real quality',d:'True labels often arrive late; you only know a loan defaulted months later. Track accuracy when labels arrive, use proxy metrics meanwhile, and watch business KPIs such as conversion.',hi:['perf'],path:['pred','perf'],w:['Delayed labels are normal.','Proxy metrics bridge the gap.','Tie model metrics to business impact.'],n:[['Labels','often delayed'],['Meanwhile','proxies'],['Ultimate','business KPIs']]},
{t:'Retrain and roll out safely',d:'Retrain on a schedule or when drift is detected. Test the new model in shadow mode (it predicts but is not used) or as a canary, compare it with the current one, and keep a rollback ready.',hi:['retrain'],path:[['drift','retrain'],['perf','retrain']],w:['Shadow mode: no risk comparison.','Canary: small share of traffic.','Rollback to the previous registered model.'],n:[['Trigger','schedule · drift'],['Test','shadow · canary'],['Safety','rollback']]}
]}]],
['ag','ag-loop',[
{id:'ag-reason',title:'Reasoning patterns: ReAct, planning and reflection',
nodes:{task:[0,1,'Task','user goal','user'],plan:[1,0,'Plan','break into steps','doc'],act:[2,1,'Act','tool call','gear'],obs:[3,1,'Observe','tool result','doc'],refl:[2,2,'Reflect','critique · fix','ai'],ans:[4,1,'Answer','final output','doc']},
edges:[['task','plan'],['task','act'],['plan','act'],['act','obs'],['obs','refl'],['refl','act'],['obs','ans']],
steps:[
{t:'ReAct: think, act, observe',d:'In the ReAct pattern the model alternates between a short reasoning step, an action (usually a tool call) and reading the result. It suits tasks where each step depends on what was just found.',hi:['act','obs'],path:['task','act','obs'],w:['Good for lookups and step-by-step tasks.','Each loop adds evidence.','Simple and widely supported.'],n:[['Pattern','ReAct'],['Loop','think · act · observe'],['Best for','tool lookups']]},
{t:'Plan, then execute',d:'For longer tasks, first ask the model for a step-by-step plan, then execute the steps, replanning if something fails. Plans make progress visible and reduce wandering.',hi:['plan','act'],path:['task','plan','act'],w:['Plan once, execute many steps.','Replan when a step fails.','Show the plan to the user for approval.'],n:[['Pattern','plan-and-execute'],['Benefit','less wandering'],['Fallback','replan']]},
{t:'Reflection',d:'After producing a result, the agent (or a second "critic" model) checks it against the goal and fixes problems. Generator-critic loops improve code, writing and research quality at extra cost.',hi:['refl','act','obs'],path:['obs','refl','act'],w:['Critique against explicit criteria.','Tests are the best critics for code.','Limit rounds to control cost.'],n:[['Pattern','reflection'],['Variant','generator-critic'],['Cost','more tokens']]},
{t:'Choose the simplest pattern that works',d:'Many tasks need just one well-prompted call. Add tools for lookups, planning for long tasks, and reflection where quality matters most. Every extra loop adds latency, cost and new ways to fail.',hi:['ans'],path:['obs','ans'],w:['Start with a single call.','Add complexity only when measured.','Evaluate each pattern on real tasks.'],n:[['Simple','one call'],['Lookups','ReAct'],['Quality','reflection']]}
]},
{id:'ag-memory',title:'Agent memory and state',
nodes:{ctx:[0,1,'Context window','working memory','doc'],sum:[1,0,'Summariser','compress history','ai'],agent:[2,1,'Agent','reads · writes','ai'],epi:[3,0,'Episodic','past runs','db'],sem:[3,2,'Semantic','facts · vector DB','db'],ck:[1,2,'Checkpoint','saved state','db'],user:[4,1,'User profile','preferences','user']},
edges:[['ctx','agent'],['ctx','sum'],['sum','agent'],['agent','epi'],['agent','sem'],['agent','ck'],['agent','user']],
steps:[
{t:'Working memory is the context window',d:'Everything an agent knows right now must fit in its context window. Long tasks overflow it, so agents trim old messages or summarise them into a short running record.',hi:['ctx','sum'],path:['ctx','sum','agent'],w:['Context is limited and costs tokens.','Summarise old turns.','Keep tool outputs short.'],n:[['Short-term','context window'],['Overflow','summarise'],['Cost','per token']]},
{t:'Long-term memory types',d:'Episodic memory records what happened in past runs; semantic memory stores facts, often in a vector database; procedural memory is how to do things, usually instructions. Agents retrieve only what is relevant.',hi:['epi','sem'],path:[['agent','epi'],['agent','sem']],w:['Episodic: past interactions.','Semantic: facts and knowledge.','Procedural: rules and how-tos.'],n:[['Episodic','what happened'],['Semantic','what is true'],['Procedural','how to do it']]},
{t:'Checkpoint the state',d:'Saving the agent’s state after every step means a run can resume after a crash, pause for human approval and continue, or be replayed from any step to debug what went wrong.',hi:['ck'],path:['agent','ck'],w:['Resume after failures.','Human-in-the-loop pauses.','Replay steps for debugging.'],n:[['Save','every step'],['Enables','resume · approve'],['Debug','replay']]},
{t:'Memory hygiene',d:'Decide what is worth remembering, let users see and delete it, expire stale facts, and treat stored memories as untrusted: a malicious web page could plant instructions that resurface later.',hi:['user'],path:['agent','user'],w:['Store less, but better.','Users can view and delete memories.','Memories are data, not instructions.'],n:[['Keep','useful facts'],['Users','view · delete'],['Risk','memory injection']]}
]}]],
['ag',null,[
{id:'ag-graph',title:'Agent frameworks and graph workflows',
nodes:{start:[0,1,'Start','user input','user'],router:[1,1,'Router node','choose path','gear'],research:[2,0,'Research node','search tools','ai'],write:[2,2,'Write node','draft answer','ai'],review:[3,1,'Review node','approve?','lock'],end:[4,1,'End','final result','doc']},
edges:[['start','router'],['router','research'],['router','write'],['research','review'],['write','review'],['review','router'],['review','end']],
steps:[
{t:'From chains to graphs',d:'Simple pipelines run steps in a fixed line. Real agents need branches, loops and retries, so frameworks model them as graphs: nodes do work, edges decide what runs next.',hi:['start','router','research'],path:['start','router','research'],w:['Nodes: functions or LLM calls.','Edges: fixed or conditional.','Loops allow retry and refinement.'],n:[['Unit','node'],['Routing','conditional edges'],['Enables','loops']]},
{t:'Shared state between nodes',d:'Each node reads and updates a shared state object, such as the question, sources found and the draft. The graph passes it along, which keeps every step inspectable.',hi:['research','review'],path:['research','review'],w:['Typed state makes bugs obvious.','Each node does one job.','State can be checkpointed.'],n:[['Data','shared state'],['Style','one job per node'],['Plus','checkpoints']],lang:'Python (LangGraph)',c:`from langgraph.graph import StateGraph, END

graph = StateGraph(State)
graph.add_node("research", research)
graph.add_node("write", write)
graph.add_node("review", review)
graph.set_entry_point("research")
graph.add_edge("research", "write")
graph.add_edge("write", "review")
graph.add_conditional_edges("review", needs_fix, {"fix": "write", "done": END})
app = graph.compile()`},
{t:'Loops and human approval',d:'If the review node finds problems, the graph loops back to writing. You can also pause at a node and wait for a person to approve before continuing, essential for actions like sending emails.',hi:['review','router','write'],path:['research','review','router','write','review'],w:['Cap the number of loops.','Interrupt before risky actions.','Resume from the saved state.'],n:[['Loop','review → write'],['Cap','max rounds'],['Pause','human approval']]},
{t:'Choosing a framework',d:'LangGraph focuses on stateful graphs, CrewAI on role-based teams, and AutoGen on conversations between agents. Model providers also offer agent SDKs. Plain code with a simple loop is often enough: start there.',hi:['end'],path:['review','end'],w:['Frameworks change fast; concepts last.','Pick by need: graphs, roles or chat.','Avoid lock-in for simple tasks.'],n:[['Graphs','LangGraph'],['Roles','CrewAI'],['Chat','AutoGen']]}
]},
{id:'ag-ops',title:'Running agents in production',
nodes:{agent:[0,1,'Agent','in production','ai'],sand:[1,0,'Sandbox','isolated code','lock'],lim:[1,2,'Limits','steps · cost · time','gear'],trace:[2,1,'Tracing','every step logged','doc'],evalr:[3,1,'Evaluation','trajectories','gear'],hum:[4,0,'Human review','approvals','user'],dash:[4,2,'Dashboards','cost · success','doc']},
edges:[['agent','sand'],['agent','lim'],['agent','trace'],['trace','evalr'],['evalr','hum'],['evalr','dash']],
steps:[
{t:'Sandbox tool execution',d:'Agents that run code or browse must do it in isolation: a container or micro-VM with no access to your servers, secrets or internal network, and an allowlist for outside sites.',hi:['sand'],path:['agent','sand'],w:['Never run model-written code on the host.','No secrets inside the sandbox.','Network allowlists limit damage.'],n:[['Isolation','container · micro-VM'],['Secrets','none inside'],['Network','allowlist']]},
{t:'Limits and circuit breakers',d:'Set a maximum number of steps, a token or money budget and a timeout for every run. If the same tool call keeps failing, stop instead of looping forever.',hi:['lim'],path:['agent','lim'],w:['Max steps per run.','Budget per user and per run.','Stop repeated failing calls.'],n:[['Steps','capped'],['Budget','per run'],['Breaker','on repeat failures']]},
{t:'Trace every step',d:'Log each model call, tool call, input, output, token count and latency as one trace. When a user reports a bad result, you can replay exactly what the agent did.',hi:['trace'],path:['agent','trace'],w:['One trace per run, a span per step.','Tools: LangSmith, Arize Phoenix, OpenTelemetry.','Redact personal data in logs.'],n:[['Unit','trace · span'],['Tools','LangSmith · Phoenix'],['Track','tokens · latency']]},
{t:'Evaluate trajectories',d:'Judge not only the final answer but the path: did the agent pick sensible tools, avoid wasted steps and stay within policy? Track success rate and cost per task over time, and send risky actions to humans.',hi:['evalr','hum','dash'],path:[['trace','evalr','hum'],['evalr','dash']],w:['Test sets of real tasks.','Score tool choice and step count.','Dashboards: success rate, cost per task.'],n:[['Judge','path + answer'],['Track','success · cost'],['Risky','human review']]}
]}]]
],
practiceAdd:{
mob:{quiz:[['On Google Play, a staged rollout lets you…',['Release to a percentage of users first','Skip app review','Roll back a version','Publish your first release gradually'],0,'You raise the percentage manually; it applies to updates only.'],['iOS phased release spreads an update over…',['24 hours','7 days','30 days','90 days'],1,'1%, 2%, 5%, 10%, 20%, 50%, then 100%.'],['In MVVM, the ViewModel…',['Draws the UI','Holds UI state and handles events','Is the database','Signs the app'],1,'State flows down, events flow up.'],['A critical bug is live in the store. What can you do immediately?',['Roll back the store version','Disable the feature with remote config','Delete all old versions from phones','Nothing'],1,'Feature flags give an instant kill switch; then ship a fix.']],
iq:[['Explain your release process for Android and iOS.','Automated builds with incremented version numbers, signing via Play App Signing and Apple certificates, internal testing and TestFlight betas, store review, then staged rollout on Play and phased release on iOS while watching crash-free rate; halt and ship a fix if needed.'],['Why can’t you roll back a mobile release?','Installed versions stay on devices and stores only accept newer version numbers, so you fix forward with a new build and use feature flags or forced updates in the meantime.'],['Compose/SwiftUI vs older UI toolkits?','Declarative UI describes screens as functions of state and updates automatically, reducing sync bugs and boilerplate compared with imperative XML/UIKit view manipulation.']]},
ml:{quiz:[['Why is the median often better than the mean for salaries?',['It is easier to compute','It is not pulled by extreme values','It is always larger','It ignores half the data'],1,'Skewed data distorts the mean.'],['A p-value of 0.03 means…',['There is a 97% chance B is better','Such a result would be unlikely if there were no real difference','The test is invalid','The effect is large'],1,'It measures surprise under the null hypothesis, not truth.'],['Data drift means…',['The model file is corrupted','Live input distributions differ from training data','Labels are missing','The server is slow'],1,'Monitor key features for shifts.'],['What does a model registry store?',['Raw logs','Versioned trained models with metadata','User passwords','Dashboards'],1,'It tracks which model is in production and allows rollback.']],
iq:[['How would you design an A/B test?','Define one primary metric and minimum detectable effect, compute sample size, randomise users, run for the planned duration without peeking, then test significance and check guardrail metrics.'],['ETL vs ELT?','ETL transforms data before loading it; ELT loads raw data into the warehouse first and transforms it there, which is the common modern approach with cloud warehouses.'],['How do you know a production model needs retraining?','Monitor input drift, prediction distribution, delayed-label accuracy and business KPIs; retrain on schedule or when thresholds are crossed, validating against the current model first.']]},
ag:{quiz:[['ReAct alternates between…',['Training and testing','Reasoning, acting and observing','Encrypting and decrypting','Planning and deleting'],1,'Think, call a tool, read the result, repeat.'],['Episodic memory stores…',['Facts about the world','What happened in past interactions','The model’s weights','Tool schemas'],1,'Semantic memory holds facts; procedural holds how-tos.'],['Why sandbox agent-run code?',['It runs faster','To isolate it from your systems and secrets','It is required by Python','To save tokens'],1,'Model-written code is untrusted.'],['Trajectory evaluation checks…',['Only the final answer','The path: tools chosen, steps taken, policy followed','Server uptime','Frontend design'],1,'A right answer by a wasteful or unsafe path is still a problem.']],
iq:[['How do you stop an agent looping forever?','Step limits, budgets and timeouts, detection of repeated identical tool calls, and a fallback that returns partial results or asks a human.'],['When would you use a graph framework instead of a simple loop?','When the workflow has branches, retries, human approval points or needs checkpointing and resumption; for simple tool use, a plain loop is easier.'],['How do you give an agent long-term memory safely?','Store selected facts with retrieval, let users view and delete them, expire stale items and treat retrieved memories as untrusted data.']]}
},
roleAdd:{
mobile:{path:['mob-apps','mob-arch','mob-ui','mob-store','mob-android','mob-ios','mob-ota','fe-js','be-api','be-auth','be-ws','sec-oauth','sec-acct','qa-pyramid','ops-cicd','dsa-bigo','dsa-array','hr-intro','hr-star','p:mob','p:fe'],
 q:[['How does a staged rollout on Google Play work?','You release an update to a chosen percentage of randomly selected users, raise it manually as crash and ANR rates stay healthy, and can halt it; it applies to updates, not first releases.'],['What is iOS phased release?','Automatic updates roll out over 7 days (1%, 2%, 5%, 10%, 20%, 50%, 100%); you can pause or release to all, and users can still update manually.'],['Explain MVVM on Android or iOS.','The View renders state and sends events; the ViewModel holds UI state and calls use cases or repositories; the Model/data layer handles persistence and network.'],['How do you force users to update?','Remote config holds a minimum supported version; on launch the app compares versions and shows a blocking update screen linking to the store, or uses Play’s In-App Updates immediate flow.'],['What signing assets does each platform need?','Android: an upload key, with Google holding the app signing key via Play App Signing. iOS: a distribution certificate and provisioning profile tied to the App ID.']]},
data:{path:['py-run','py-oop','py-core','ml-pandas','ml-stats','ml-pipe','ml-classic','ml-features','ml-nn','ml-ops','ml-monitor','be-sql','cs-dbms','llm-gpu','gen-emb','llm-eval','dsa-bigo','dsa-array','hr-star','p:ml','p:py'],
 q:[['Explain p-values to a non-technical stakeholder.','If there were truly no difference, a result this large would happen only p of the time; a small p means the difference is unlikely to be random luck, not that it is large or certainly real.'],['What is a star schema?','A warehouse design with a central fact table of events and measures, joined to dimension tables that describe them, such as customer, product and date.'],['Batch vs online model serving?','Batch scores many records on a schedule cheaply; online serves predictions per request with low latency but needs an always-on, monitored API.'],['How do you track ML experiments?','Log parameters, code version, data version, metrics and artefacts for every run in a tool like MLflow, so results are comparable and reproducible.']]},
ai:{path:['py-core','py-async','be-request','llm-gen','llm-train','llm-prompt','llm-eval','llm-gpu','gen-rag','gen-emb','gen-tune','gen-safe','gen-multi','gen-voice','ag-loop','ag-reason','ag-memory','ag-mcp','ag-graph','ag-multi','ag-ops','sec-oauth','cap-tutor','dsa-bigo','hr-star','p:llm','p:gen','p:ag'],
 q:[['Compare ReAct, plan-and-execute and reflection.','ReAct interleaves reasoning and tool calls step by step; plan-and-execute makes a plan first then runs it; reflection critiques and revises output. Choose by task length and quality needs.'],['How do agents handle memory beyond the context window?','Summarise working memory, store episodic and semantic memories externally (often a vector DB), retrieve only what is relevant, and checkpoint state.'],['How do you observe and debug agents in production?','Trace every LLM and tool call with inputs, outputs, tokens and latency, replay failing runs, and evaluate trajectories on a test set.'],['How do you safely let an agent execute code?','Run it in an isolated sandbox with no secrets or internal network access, resource and time limits, and an allowlist for outbound requests.']]}
}
};

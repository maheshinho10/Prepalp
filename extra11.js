window.STACK_EXTRA11 = {
lessons: [
['be','be-middleware',[
{id:'be-node',title:'Node.js and Express',
nodes:{req:[0,1,'Requests','many at once','user'],loop:[1,1,'Event loop','one JS thread','gear'],pool:[2,0,'libuv pool','fs · crypto · DNS','server'],os:[2,2,'OS async I/O','network sockets','cloud'],exp:[3,1,'Express app','routes · middleware','server'],wk:[4,1,'Worker threads','CPU-heavy work','gear']},
edges:[['req','loop'],['loop','pool'],['loop','os'],['loop','exp'],['exp','wk']],
steps:[
{t:'One thread, non-blocking I/O',d:'Node.js runs your JavaScript on a single thread. Network calls, file reads and database queries are handed to the operating system or libuv’s thread pool, so the thread keeps serving other requests while it waits.',hi:['loop','pool','os'],path:[['req','loop','os'],['loop','pool']],w:['Great for APIs, real-time apps, proxies.','Waiting is cheap; computing blocks.','Same event loop idea as in the browser.'],n:[['JS threads','1'],['I/O','asynchronous'],['Helper pool','libuv']]},
{t:'Structure an Express app',d:'Keep routes thin: a router maps URLs to controllers, controllers call services with the business logic, and services call the database. Middleware handles cross-cutting work like auth and logging.',hi:['exp'],path:['loop','exp'],w:['routes → controllers → services → models.','Config from environment variables.','One error-handling middleware.'],n:[['Framework','Express'],['Layers','route · controller · service'],['Config','.env']],lang:'JavaScript (Express)',c:`// routes/orders.js
const router = require("express").Router();
const orders = require("../controllers/orders");

router.get("/", orders.list);
router.post("/", requireAuth, orders.create);
module.exports = router;

// app.js
app.use(express.json());
app.use("/api/orders", require("./routes/orders"));
app.use(errorHandler);`},
{t:'async/await and errors',d:'Route handlers are usually async. In Express 5, a rejected promise from a handler is passed to your error middleware automatically; in Express 4 you need try/catch or a wrapper, otherwise errors can crash the request.',hi:['exp'],path:['req','loop','exp'],w:['Always await database calls.','Central error middleware.','Never leave a promise rejection unhandled.'],n:[['Express 5','forwards rejections'],['Express 4','try/catch'],['Errors to','error middleware']],lang:'JavaScript',c:`exports.create = async (req, res) => {
  const order = await Order.create({ ...req.body, user: req.user.id });
  res.status(201).json(order);
};   // if Order.create throws, Express 5 sends it to the error handler`},
{t:'Don’t block the event loop',d:'Heavy synchronous work (big loops, image processing, sync crypto, huge JSON parsing) freezes every request. Move it to worker threads or a queue, and scale by running several Node processes behind a load balancer.',hi:['wk'],path:['exp','wk'],w:['Avoid *Sync functions in request paths.','worker_threads for CPU work.','Scale out: PM2 cluster or multiple containers.'],n:[['CPU work','worker_threads'],['Scale','multiple processes'],['Avoid','*Sync calls']]}
]},
{id:'be-mongo',title:'MongoDB and NoSQL data modelling',
nodes:{app:[0,1,'App','Mongoose · driver','server'],coll:[1,1,'Collection','orders','db'],doc:[2,0,'Document','BSON · flexible','doc'],emb:[2,2,'Embed or ref','modelling choice','gear'],idx:[3,1,'Indexes','ESR rule','gear'],agg:[4,1,'Aggregation','$match · $group','gear']},
edges:[['app','coll'],['coll','doc'],['coll','emb'],['doc','idx'],['emb','idx'],['idx','agg']],
steps:[
{t:'Documents and collections',d:'MongoDB stores JSON-like documents (BSON) in collections. Documents in one collection can have different fields, and a single document can be up to 16 MB. It fits data that is naturally nested and read together.',hi:['coll','doc'],path:['app','coll','doc'],w:['Flexible schema, but still design it.','Mongoose adds schemas and validation in Node.','16 MB per document.'],n:[['Unit','document'],['Format','BSON'],['Max size','16 MB']],lang:'JSON',c:`{
  "_id": "o-42",
  "customer": { "id": 7, "name": "Asha" },
  "items": [
    { "sku": "W-SILVER", "qty": 1, "price": 4999 }
  ],
  "status": "PAID",
  "createdAt": "2026-12-10T10:30:00Z"
}`},
{t:'Embed or reference',d:'Embed data that is read together and stays small, like order items inside an order. Reference data that grows without limit, is shared, or changes independently, like a customer referenced by many orders.',hi:['emb'],path:['coll','emb'],w:['Design for your queries.','Unbounded arrays → reference instead.','Duplicate a little data for fast reads if it rarely changes.'],n:[['Embed','read together'],['Reference','shared · growing'],['Rule','model for queries']]},
{t:'Index for your queries',d:'Without an index MongoDB scans the whole collection. For compound indexes, a good guide is the ESR rule: Equality fields first, then Sort fields, then Range fields. Check plans with explain().',hi:['idx'],path:[['doc','idx'],['emb','idx']],w:['Index filter and sort fields.','ESR order for compound indexes.','explain() shows COLLSCAN vs IXSCAN.'],n:[['Order','Equality · Sort · Range'],['Check','explain()'],['Bad sign','COLLSCAN']],lang:'JavaScript (mongosh)',c:`db.orders.createIndex({ status: 1, createdAt: -1 })
db.orders.find({ status: "PAID" }).sort({ createdAt: -1 }).explain()`},
{t:'Aggregation and transactions',d:'The aggregation pipeline processes documents in stages: $match filters, $group totals, $sort orders and $lookup joins another collection. Multi-document ACID transactions are supported when you truly need them.',hi:['agg'],path:['idx','agg'],w:['$match early to use indexes.','$lookup joins, but use sparingly.','Prefer single-document updates where possible.'],n:[['Filter','$match'],['Totals','$group'],['Join','$lookup']],lang:'JavaScript (mongosh)',c:`db.orders.aggregate([
  { $match: { status: "PAID" } },
  { $group: { _id: "$customer.id", revenue: { $sum: "$total" } } },
  { $sort: { revenue: -1 } },
  { $limit: 5 }
])`}
]},
{id:'be-dotnet',title:'.NET and ASP.NET Core',
nodes:{req:[0,1,'Request','HTTP','user'],mw:[1,1,'Middleware','app.Use…','gear'],di:[2,0,'DI container','built in','server'],ep:[2,1,'Endpoints','minimal · MVC','server'],ef:[3,1,'EF Core','ORM','db'],db:[4,1,'SQL Server','or PostgreSQL','db']},
edges:[['req','mw'],['mw','ep'],['di','ep'],['ep','ef'],['ef','db']],
steps:[
{t:'What .NET is',d:'.NET is Microsoft’s cross-platform runtime; C# is its main language. ASP.NET Core builds web APIs and apps that run on Windows, Linux and containers. It is common in banks, insurance and large enterprises.',hi:['req','mw'],path:['req','mw','ep'],w:['Cross-platform since .NET Core.','Long-term support releases every two years.','Strong typing, great tooling.'],n:[['Language','C#'],['Web','ASP.NET Core'],['Runs on','Windows · Linux']]},
{t:'The middleware pipeline',d:'Like Express, ASP.NET Core processes each request through middleware in order: exception handling, HTTPS redirection, authentication, authorisation, then your endpoints.',hi:['mw','ep'],path:['req','mw','ep'],w:['Order of app.Use… calls matters.','UseAuthentication before UseAuthorization.','Minimal APIs or controllers.'],n:[['Configure','Program.cs'],['Order','auth → authz'],['Styles','minimal · controllers']],lang:'C# (ASP.NET Core)',c:`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<ShopDb>(o => o.UseNpgsql(builder.Configuration.GetConnectionString("Shop")));
builder.Services.AddScoped<OrderService>();
builder.Services.AddAuthentication().AddJwtBearer();
builder.Services.AddAuthorization();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.MapPost("/orders", (CreateOrder req, OrderService svc) => svc.Create(req))
   .RequireAuthorization();
app.Run();`},
{t:'Built-in dependency injection',d:'ASP.NET Core has DI built in. Choose a lifetime per service: Singleton (one for the app), Scoped (one per request, typical for database contexts) or Transient (new every time).',hi:['di'],path:['di','ep'],w:['DbContext → Scoped.','Stateless helpers → Transient or Singleton.','Don’t inject Scoped into Singleton.'],n:[['App-wide','Singleton'],['Per request','Scoped'],['Every time','Transient']]},
{t:'Entity Framework Core',d:'EF Core maps C# classes to tables. You query with LINQ, and migrations evolve the schema. Use async methods, and AsNoTracking() for read-only queries to save work.',hi:['ef','db'],path:['ep','ef','db'],w:['LINQ queries compile to SQL.','Migrations version the schema.','Include() to avoid N+1.'],n:[['Query','LINQ'],['Schema','migrations'],['Reads','AsNoTracking']],lang:'C#',c:`var paid = await db.Orders
    .Where(o => o.Status == Status.Paid)
    .Include(o => o.Items)
    .AsNoTracking()
    .ToListAsync();`}
]}]],
['fe','fe-js',[
{id:'fe-ts',title:'TypeScript essentials',
nodes:{js:[0,1,'JavaScript','dynamic types','doc'],ts:[1,1,'TypeScript','static types','doc'],tc:[2,1,'Type checker','tsc · editor','gear'],types:[3,0,'Type tools','unions · generics','gear'],util:[3,2,'Utility types','Partial · Pick','gear'],out:[4,1,'Plain JS','runs anywhere','browser']},
edges:[['js','ts'],['ts','tc'],['tc','types'],['tc','util'],['types','out'],['util','out']],
steps:[
{t:'Why TypeScript',d:'TypeScript adds types to JavaScript. The compiler and your editor catch mistakes, like a typo in a property name or passing a string where a number is expected, before the code runs. Types are removed when compiling to plain JavaScript.',hi:['js','ts','tc'],path:['js','ts','tc'],w:['Errors at compile time, not in production.','Better autocomplete and refactoring.','Expected for most frontend and Node roles.'],n:[['Adds','static types'],['Output','plain JS'],['Benefit','earlier errors']]},
{t:'Types, interfaces and unions',d:'Describe shapes with interfaces or type aliases. Union types say a value can be one of several types; TypeScript narrows the type inside if checks, so each branch knows exactly what it has.',hi:['tc','types'],path:['tc','types'],w:['Optional fields with ?.','Literal unions for fixed values.','Narrow with typeof, in or a status field.'],n:[['Shape','interface · type'],['One of','union'],['Narrowing','if checks']],lang:'TypeScript',c:`interface Order {
  id: string;
  total: number;
  coupon?: string;                       // optional
  status: "PENDING" | "PAID" | "FAILED"; // literal union
}

function label(o: Order) {
  if (o.status === "PAID") return "Paid ✓";
  return o.coupon ? \`Pending (\${o.coupon})\` : "Pending";
}`},
{t:'Generics',d:'Generics let one function or type work with many types while staying type-safe, like a typed API helper that returns whatever shape you ask for.',hi:['types'],path:['tc','types','out'],w:['<T> is a type parameter.','Used in arrays, promises, API helpers.','Constrain with extends.'],n:[['Syntax','<T>'],['Example','Promise<T>'],['Limit','T extends …']],lang:'TypeScript',c:`async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  return res.json() as Promise<T>;
}

const orders = await getJson<Order[]>("/api/orders");  // typed as Order[]`},
{t:'Utility types and strict mode',d:'Built-in utility types derive new types from existing ones: Partial makes fields optional, Pick and Omit select fields, Record builds maps. Turn on strict mode so null and undefined are checked.',hi:['util','out'],path:['tc','util','out'],w:['"strict": true in tsconfig.','Avoid any; use unknown and narrow.','Utility types reduce duplication.'],n:[['Optional all','Partial<T>'],['Select','Pick · Omit'],['Setting','strict: true']],lang:'TypeScript',c:`type OrderUpdate  = Partial<Pick<Order, "coupon" | "status">>;
type OrderSummary = Omit<Order, "coupon">;
type StockBySku   = Record<string, number>;`}
]}]],
['fe','fe-react',[
{id:'fe-angular',title:'Angular fundamentals',
nodes:{comp:[0,1,'Component','template + class','browser'],tpl:[1,0,'Template','@if · @for','doc'],svc:[1,2,'Service','@Injectable','server'],di:[2,1,'DI','inject()','gear'],rx:[3,1,'RxJS','Observables','queue'],sig:[4,0,'Signals','reactive state','gear'],http:[4,2,'HttpClient','API calls','cloud']},
edges:[['comp','tpl'],['comp','svc'],['svc','di'],['di','rx'],['rx','sig'],['rx','http']],
steps:[
{t:'Components and templates',d:'An Angular app is a tree of components, each a TypeScript class with an HTML template. Modern Angular uses standalone components and built-in control flow (@if, @for) in templates. It is widely used in Indian enterprise projects.',hi:['comp','tpl'],path:['comp','tpl'],w:['Full framework: routing, forms, HTTP built in.','Standalone components in modern Angular.','TypeScript everywhere.'],n:[['Language','TypeScript'],['Templates','@if · @for'],['Style','standalone']],lang:'TypeScript (Angular)',c:`@Component({
  selector: "app-cart",
  standalone: true,
  template: \`
    @for (item of items(); track item.id) {
      <p>{{ item.name }}: ₹{{ item.price }}</p>
    }
    <strong>Total: ₹{{ total() }}</strong>
  \`,
})
export class CartComponent {
  items = signal<Item[]>([]);
  total = computed(() => this.items().reduce((s, i) => s + i.price, 0));
}`},
{t:'Services and dependency injection',d:'Shared logic and data access live in services marked @Injectable. Angular’s DI system creates them and injects them into components, typically as app-wide singletons with providedIn: "root".',hi:['svc','di'],path:['comp','svc','di'],w:['Components display; services fetch and compute.','inject() or constructor injection.','providedIn: "root" = one shared instance.'],n:[['Decorator','@Injectable'],['Scope','providedIn root'],['Inject','inject()']]},
{t:'RxJS and HttpClient',d:'HttpClient returns Observables: streams you transform with operators like map, switchMap and catchError. The async pipe subscribes in templates and unsubscribes automatically, avoiding memory leaks.',hi:['rx','http'],path:['di','rx','http'],w:['Observable = stream of values over time.','switchMap cancels outdated requests (search boxes).','Unsubscribe or use the async pipe.'],n:[['Stream','Observable'],['Search','switchMap'],['Errors','catchError']],lang:'TypeScript',c:`results$ = this.search.valueChanges.pipe(
  debounceTime(300),
  switchMap(q => this.http.get<Product[]>(\`/api/products?q=\${q}\`)),
  catchError(() => of([]))
);`},
{t:'Signals and change detection',d:'Signals hold reactive state: signal() for values, computed() for derived values and effect() for side effects. With OnPush change detection and signals, Angular updates only what changed, much like React re-rendering affected components.',hi:['sig'],path:['rx','sig'],w:['signal / computed / effect.','OnPush for performance.','Interviews often compare Angular with React.'],n:[['State','signal()'],['Derived','computed()'],['Faster','OnPush']]}
]}]],
['fd','fd-git',[
{id:'fd-gitadv',title:'Git beyond the basics',
nodes:{feat:[0,1,'Feature branch','your commits','doc'],main:[1,1,'main','team history','cloud'],merge:[2,0,'Merge','keeps history','gear'],rebase:[2,2,'Rebase','linear history','gear'],conf:[3,1,'Conflicts','resolve · test','lock'],rescue:[4,1,'Rescue tools','stash · reflog','gear']},
edges:[['feat','main'],['main','merge'],['main','rebase'],['merge','conf'],['rebase','conf'],['conf','rescue']],
steps:[
{t:'Merge vs rebase',d:'Merge joins two branches with a merge commit and keeps history exactly as it happened. Rebase replays your commits on top of the latest main for a straight, linear history. Never rebase commits others have already pulled.',hi:['merge','rebase'],path:[['feat','main','merge'],['main','rebase']],w:['Merge: safe, true history.','Rebase: clean history, rewrites commits.','Golden rule: don’t rebase shared branches.'],n:[['Merge','merge commit'],['Rebase','linear'],['Rule','not on shared branches']],lang:'Terminal',c:`git switch feature/cart
git fetch origin
git rebase origin/main        # replay my commits on latest main
# or
git merge origin/main         # bring main into my branch`},
{t:'Resolve conflicts',d:'A conflict happens when two branches change the same lines. Git marks both versions in the file; you choose the right result, remove the markers, run the tests, then add and continue.',hi:['conf'],path:[['merge','conf'],['rebase','conf']],w:['Read both sides before choosing.','Run tests after resolving.','Small, frequent merges = fewer conflicts.'],n:[['Markers','<<<<<<< ======= >>>>>>>'],['Then','git add'],['Finish','merge/rebase --continue']],lang:'Text',c:`<<<<<<< HEAD
const GST = 0.18;
=======
const GST_RATE = 0.18;
>>>>>>> feature/cart`},
{t:'Clean up history',d:'Before opening a pull request, tidy your commits: interactive rebase squashes "fix typo" commits, --amend edits the last commit, and cherry-pick copies one specific commit to another branch, for example a hotfix.',hi:['rebase'],path:['main','rebase'],w:['git rebase -i to squash.','git commit --amend for the last commit.','cherry-pick for hotfixes.'],n:[['Squash','rebase -i'],['Edit last','--amend'],['Copy one','cherry-pick']],lang:'Terminal',c:`git rebase -i HEAD~3          # squash the last 3 commits
git commit --amend            # edit the last commit
git cherry-pick a1b2c3d       # copy one commit to this branch`},
{t:'Rescue tools',d:'stash parks unfinished work; revert safely undoes a pushed commit with a new commit; reset moves your branch pointer (only for local commits); reflog lists everywhere HEAD has been, so "lost" commits can be recovered; bisect finds which commit introduced a bug.',hi:['rescue'],path:['conf','rescue'],w:['Pushed? Use revert, not reset.','reflog rescues lost commits.','bisect finds the bad commit fast.'],n:[['Park work','stash'],['Undo pushed','revert'],['Recover','reflog']],lang:'Terminal',c:`git stash && git stash pop
git revert a1b2c3d            # safe undo on shared branches
git reflog                    # find lost commits
git bisect start              # binary-search for the bad commit`}
]}]],
['hr',null,[
{id:'hr-resume',title:'Resume and LinkedIn that get shortlisted',
nodes:{jd:[0,1,'Job description','keywords','doc'],ats:[1,1,'ATS scan','simple format','gear'],bullets:[2,0,'Impact bullets','numbers','doc'],proj:[2,2,'Projects','links · GitHub','server'],li:[3,1,'LinkedIn','headline · about','user'],short:[4,1,'Shortlisted','recruiter call','user']},
edges:[['jd','ats'],['ats','bullets'],['ats','proj'],['bullets','li'],['proj','li'],['li','short']],
steps:[
{t:'Get past the ATS',d:'Many companies filter resumes with applicant tracking systems before a person reads them. Use a simple single-column layout, standard headings (Experience, Projects, Skills, Education), a PDF file, and honestly include the skills the job description asks for.',hi:['jd','ats'],path:['jd','ats'],w:['No tables, text boxes or images for key info.','Standard section headings.','Mirror real skills from the job post.'],n:[['Layout','single column'],['File','PDF'],['Keywords','from the JD']]},
{t:'Write impact bullets',d:'Describe results, not duties. A useful pattern: "Accomplished X, measured by Y, by doing Z." Numbers make claims believable and memorable.',hi:['bullets'],path:['ats','bullets'],w:['Start with a strong verb.','Add a number: %, time, users, ₹.','One line per bullet where possible.'],n:[['Pattern','X · Y · Z'],['Include','numbers'],['Avoid','"responsible for"']],lang:'Text',c:`Before: Responsible for working on the checkout API.

After:  Cut checkout API response time from 800 ms to 200 ms
        by adding Redis caching and fixing slow SQL queries,
        reducing cart drop-offs by 12%.`},
{t:'Show projects with proof',d:'List 2–3 strong projects with the problem, tech stack, your contribution and a result, plus a link to the live demo and GitHub. A clear README with screenshots matters; recruiters skim.',hi:['proj'],path:['ats','proj'],w:['Live link + GitHub for each project.','README: what, why, how to run, screenshots.','Freshers: projects replace experience.'],n:[['Projects','2–3'],['Proof','live demo · GitHub'],['README','screenshots']]},
{t:'Make LinkedIn work for you',d:'Use a headline with your role and key skills, a short About section, your best projects under Featured, and skills that match your target roles. You can signal you are open to work to recruiters only, without a public badge.',hi:['li','short'],path:['li','short'],w:['Headline: role + 2–3 skills.','Featured: projects and demos.','Open to work: recruiters-only option.'],n:[['Headline','role + skills'],['Featured','projects'],['Visibility','recruiters only']]}
]}]]
],
roleAdd:{
be:{path:['fd-net','fd-git','fd-gitadv','fd-linux','be-request','be-middleware','be-node','be-auth','be-sql','be-mongo','be-api','be-ws','be-docker','be-micro','be-dotnet','py-run','py-core','py-async','java-core','java-spring','unit-backend','unit-tdd','cs-dbms','cs-os','cs-design','lld-approach','sd-scale','sd-shard','sd-url','sec-web','sec-oauth','dsa-bigo','dsa-array','dsa-tree','dsa-graph','dsa-dp','hr-resume','hr-star','p:be','p:unit','p:sd','p:dsa']},
fe:{path:['fd-net','fd-git','fd-gitadv','fe-load','fe-js','fe-ts','fe-react','fe-angular','fe-css','fe-perf','unit-frontend','unit-tdd','ux-figma','ux-a11y','be-api','be-auth','sec-web','cs-design','qa-pyramid','auto-playwright','dsa-bigo','dsa-array','dsa-stack','hr-resume','hr-intro','hr-star','p:fe','p:unit','p:dsa']},
fs:{path:['fd-git','fd-gitadv','fe-load','fe-js','fe-ts','fe-react','fe-css','be-request','be-middleware','be-node','be-auth','be-sql','be-mongo','be-api','be-docker','unit-frontend','unit-backend','ops-cicd','sd-scale','sd-url','arch-overview','sec-web','qa-pyramid','auto-playwright','cap-tutor','dsa-bigo','dsa-array','hr-resume','hr-intro','hr-offer','p:fe','p:be','p:unit','p:cap']},
lead:{path:['arch-overview','arch-interview','arch-frontend','arch-backend','arch-data','arch-reliability','arch-security','arch-case','lld-approach','lld-booking','lld-parking','sd-scale','sd-shard','sd-url','be-middleware','be-micro','be-api','fe-perf','cs-design','ops-cicd','ops-deploy','ops-sre','sec-oauth','unit-tdd','fd-gitadv','hr-star','hr-offer','p:arch','p:lld','p:sd','p:hr']},
devops:{path:['fd-net','fd-linux','fd-git','fd-gitadv','cs-net','cs-os','net-sub','be-docker','ops-cloud','cert-aws','cert-azure','ops-cicd','ops-iac','ops-k8s','ops-deploy','ops-mon','ops-sre','sd-scale','sd-shard','be-micro','sec-https','sec-cloud','sec-acct','qa-perf','hr-resume','hr-star','p:ops','p:cert','p:sec']},
sdet:{path:['qa-pyramid','qa-techniques','unit-frontend','unit-backend','unit-tdd','auto-selenium','auto-playwright','auto-appium','auto-framework','qa-perf','be-api','be-sql','fe-js','fe-ts','java-core','fd-git','fd-gitadv','fd-linux','ops-cicd','be-docker','dsa-bigo','dsa-array','hr-resume','hr-star','p:auto','p:unit','p:qa']},
java:{path:['java-core','java-coll','java-thread','java-spring','java-security','be-request','be-middleware','be-sql','be-api','be-micro','cs-design','lld-approach','lld-parking','unit-backend','be-docker','ops-cicd','sd-scale','fd-gitadv','dsa-bigo','dsa-array','dsa-tree','hr-resume','hr-star','p:java','p:lld','p:dsa']}
}
};

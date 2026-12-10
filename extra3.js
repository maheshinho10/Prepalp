window.STACK_EXTRA3 = {
lessons: [
['fd','fd-git',[
{id:'fd-linux',title:'Linux and the command line',
nodes:{you:[0,1,'You','terminal','user'],sh:[1,1,'Shell','bash · zsh','gear'],fs:[2,0,'File system','/home · /etc','db'],pr:[2,2,'Processes','ps · top','server'],perm:[3,0,'Permissions','rwx · chmod','lock'],net:[3,2,'Network','curl · ss','cloud'],logs:[4,1,'Logs','journalctl · tail','doc']},
edges:[['you','sh'],['sh','fs'],['sh','pr'],['fs','perm'],['pr','net'],['sh','logs']],
steps:[
{t:'The shell',d:'Almost every server runs Linux, and you control it through a shell like bash. Commands are small tools you chain together with pipes (|), sending one command’s output into the next.',hi:['you','sh'],path:['you','sh'],w:['Small commands, combined with pipes.','Tab completes names; ↑ recalls history.','man <command> shows the manual.'],n:[['Shell','bash · zsh'],['Chain','| pipe'],['Help','man · --help']],lang:'Terminal',c:`pwd                          # where am I?
ls -la                       # list files, including hidden
cd /var/log                  # change directory
grep "ERROR" app.log | wc -l # count error lines`},
{t:'Files and permissions',d:'Every file has an owner, a group and permissions for read (r), write (w) and execute (x). chmod 755 means the owner can do everything and others can read and execute.',hi:['fs','perm'],path:['sh','fs','perm'],w:['Permissions: user · group · others.','r=4, w=2, x=1 → 7 = rwx.','sudo runs a command as administrator: use carefully.'],n:[['755','rwx r-x r-x'],['644','rw- r-- r--'],['Owner','chown']],lang:'Terminal',c:`ls -l deploy.sh      # -rw-r--r-- 1 mahesh dev ...
chmod +x deploy.sh   # make it executable
chown www-data:www-data /var/www -R`},
{t:'Processes and resources',d:'When a server is slow, check what is running and what is full. ps and top show processes and CPU use; df shows disk space; free shows memory; systemctl manages services.',hi:['pr','net'],path:['sh','pr','net'],w:['top / htop: live CPU and memory.','kill <pid> stops a process.','Full disks cause many mysterious outages.'],n:[['CPU','top · htop'],['Disk','df -h'],['Services','systemctl']],lang:'Terminal',c:`ps aux | grep python       # find a process
top                        # live CPU / memory
df -h                      # disk usage
free -h                    # memory
systemctl status nginx     # is the service running?`},
{t:'Logs and networking',d:'Logs explain what happened; network tools show whether services can talk. These commands come up constantly in DevOps and backend interviews.',hi:['logs','net'],path:['sh','logs'],w:['tail -f follows a log live.','curl tests an HTTP endpoint.','ss shows which ports are listening.'],n:[['Live log','tail -f'],['HTTP test','curl -I'],['Ports','ss -tlnp']],lang:'Terminal',c:`tail -f /var/log/nginx/error.log
journalctl -u myapp --since "10 min ago"
curl -I https://example.com     # just the headers
ss -tlnp                        # listening ports
ssh user@server-ip              # log in remotely`}
]}]],
['cs','cs-net',[
{id:'cs-design',title:'OOP principles and design patterns',
nodes:{enc:[0,0,'Encapsulation','hide details','lock'],abs:[0,2,'Abstraction','simple interface','doc'],inh:[1,0,'Inheritance','reuse code','doc'],pol:[1,2,'Polymorphism','many forms','gear'],solid:[2,1,'SOLID','5 principles','doc'],sing:[3,0,'Singleton','one instance','node'],fact:[3,1,'Factory','creates objects','server'],obs:[3,2,'Observer','notify subscribers','queue'],app:[4,1,'Clean code','easy to change','doc']},
edges:[['enc','solid'],['abs','solid'],['inh','solid'],['pol','solid'],['solid','sing'],['solid','fact'],['solid','obs'],['fact','app'],['sing','app'],['obs','app']],
steps:[
{t:'The four pillars of OOP',d:'Encapsulation hides internal data behind methods. Abstraction exposes a simple interface. Inheritance reuses code from a parent class. Polymorphism lets different classes respond to the same method call in their own way.',hi:['enc','abs','inh','pol'],path:[['enc','solid'],['pol','solid']],w:['Encapsulation: private data, public methods.','Polymorphism: same call, different behaviour.','Give a real example for each in interviews.'],n:[['Pillars','4'],['Most asked','polymorphism'],['Python','duck typing']],lang:'Python',c:`class Payment:
    def pay(self, amount): raise NotImplementedError

class UPI(Payment):
    def pay(self, amount): return f"Paid ₹{amount} via UPI"

class Card(Payment):
    def pay(self, amount): return f"Paid ₹{amount} by card"

for p in [UPI(), Card()]:
    print(p.pay(500))       # same call, different behaviour`},
{t:'SOLID principles',d:'Five guidelines for code that is easy to change: Single responsibility, Open/closed, Liskov substitution, Interface segregation and Dependency inversion.',hi:['solid'],path:[['abs','solid'],['inh','solid']],w:['S: one reason to change per class.','O: extend behaviour without editing old code.','D: depend on interfaces, not concrete classes.'],n:[['S','single responsibility'],['O','open / closed'],['D','dependency inversion']]},
{t:'Common design patterns',d:'Patterns are proven solutions to recurring problems. Factory creates objects without hard-coding the class; Singleton ensures one instance; Observer notifies subscribers; Strategy swaps algorithms at runtime.',hi:['fact','sing','obs'],path:['solid','fact','app'],w:['Factory: decide which class to create.','Observer: event listeners, pub/sub.','Strategy: pluggable behaviour (e.g. payment methods).'],n:[['Creational','factory · singleton'],['Behavioural','observer · strategy'],['Structural','adapter · decorator']],lang:'Python',c:`def payment_factory(method):
    return {"upi": UPI, "card": Card}[method]()

payment_factory("upi").pay(999)`},
{t:'Composition over inheritance',d:'Deep inheritance trees become fragile. Prefer composing objects from smaller parts ("has a") over long chains of "is a". Use patterns when they remove real duplication, not to look clever.',hi:['app'],path:[['solid','sing','app'],['solid','obs','app']],w:['"Has a" is often better than "is a".','Singletons are hard to test: use sparingly.','Simple code beats pattern-heavy code.'],n:[['Prefer','composition'],['Avoid','deep hierarchies'],['Goal','easy to change']]}
]}]],
['dsa','dsa-dp',[
{id:'dsa-greedy',title:'Greedy and backtracking',
nodes:{st:[2,0,'Start','empty choice','node'],a:[1,1,'Pick 1','path [1]','node'],b:[3,1,'Pick 2','path [2]','node'],aa:[0,2,'[1, 2]','valid','node'],ab:[2,2,'[1, 3]','dead end','node'],ba:[4,2,'[2, 3]','valid','node']},
edges:[['st','a'],['st','b'],['a','aa'],['a','ab'],['b','ba']],
steps:[
{t:'Greedy: best choice right now',d:'A greedy algorithm makes the locally best choice at each step. Making ₹18 with coins 10, 5, 2, 1: take 10, then 5, then 2, then 1. Four coins, and here that is optimal.',hi:['st','a','aa'],path:['st','a','aa'],w:['Fast and simple: often O(n log n) with sorting.','Never reconsiders a choice.','Works only when local best leads to global best.'],n:[['Idea','local best'],['Speed','fast'],['Risk','not always optimal']],lang:'Python',c:`def min_coins(amount, coins=(10, 5, 2, 1)):
    count = 0
    for c in coins:            # biggest first
        count += amount // c
        amount %= c
    return count               # min_coins(18) -> 4`},
{t:'When greedy fails',d:'With coins 1, 3 and 4, greedy makes 6 as 4+1+1 (three coins), but 3+3 needs only two. When greedy fails, use dynamic programming. Greedy does work for interval scheduling, merging intervals and jump game.',hi:['b','ba'],path:['st','b','ba'],w:['Test greedy ideas on small counter-examples.','Intervals: sort by end time.','Unsure? Try DP instead.'],n:[['Fails','coins 1·3·4'],['Works','intervals'],['Fallback','DP']]},
{t:'Backtracking: try, recurse, undo',d:'Backtracking explores every choice like a tree. Add a choice, recurse, then remove it and try the next one. It generates subsets, permutations and combinations.',hi:['a','ab','aa'],path:['st','a','ab','a','aa'],w:['Choose → explore → un-choose.','Generates all valid answers.','Classic: subsets, permutations, N-Queens.'],n:[['Pattern','choose · explore · undo'],['Subsets','O(2ⁿ)'],['Permutations','O(n!)']],lang:'Python',c:`def subsets(nums):
    res, path = [], []
    def go(i):
        if i == len(nums):
            res.append(path[:]); return
        path.append(nums[i]); go(i + 1)   # choose
        path.pop();          go(i + 1)    # undo, skip
    go(0)
    return res`},
{t:'Prune early',d:'Backtracking is exponential, so stop exploring a branch the moment it cannot lead to an answer. That is what makes Sudoku solvers and Word Search fast enough.',hi:['ab'],path:[['st','a','ab'],['st','b','ba']],w:['Check constraints before recursing.','Sort input to prune duplicates.','Classics: Combination Sum, Word Search, N-Queens.'],n:[['Cost','exponential'],['Fix','pruning'],['Classic','N-Queens']]}
]}]],
['fe','fe-load',[
{id:'fe-js',title:'How JavaScript runs',
nodes:{code:[0,1,'Your JS','script.js','doc'],stack:[1,1,'Call stack','runs now','queue'],web:[2,0,'Web APIs','timers · fetch','browser'],loop:[2,2,'Event loop','picks next task','gear'],micro:[4,1,'Microtasks','promises','queue'],macro:[4,2,'Task queue','timers · events','queue']},
edges:[['code','stack'],['stack','web'],['web','micro'],['web','macro'],['micro','loop'],['macro','loop'],['loop','stack']],
steps:[
{t:'One thread, one call stack',d:'JavaScript runs one piece of code at a time on a single thread. Each function call is pushed onto the call stack and popped off when it returns. A long loop blocks everything, including clicks.',hi:['code','stack'],path:['code','stack'],w:['Single-threaded: one thing at a time.','Blocking code freezes the page.','Stack overflow = too much recursion.'],n:[['Threads','1'],['Runs','top of stack'],['Blocking','freezes UI']]},
{t:'Slow work goes to the browser',d:'setTimeout, fetch and event listeners are handled by browser Web APIs, not by JavaScript itself. When they finish, their callbacks wait in a queue instead of interrupting your code.',hi:['web'],path:['stack','web'],w:['The browser waits; JS keeps running.','Callbacks are queued when ready.','Node.js uses a similar model.'],n:[['Timers','setTimeout'],['Network','fetch'],['Then','queued']]},
{t:'The event loop decides what runs next',d:'When the call stack is empty, the event loop first runs all microtasks (promise callbacks), then one task from the task queue (timers, events). This explains a famous interview question.',hi:['loop','micro','macro'],path:[['web','micro','loop','stack'],['web','macro','loop','stack']],w:['Sync code first.','Then all microtasks (promises).','Then the next task (setTimeout).'],n:[['1st','sync code'],['2nd','microtasks'],['3rd','tasks']],lang:'JavaScript',c:`console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Output: A D C B`},
{t:'Closures and async/await',d:'A closure is a function that remembers variables from where it was created. async/await is a cleaner way to write promises: await pauses that function, not the whole page.',hi:['code','stack'],path:['code','stack','web'],w:['Closures power private state and React hooks.','async functions always return a promise.','Use try/catch around await for errors.'],n:[['Closure','remembers scope'],['await','pauses function'],['Errors','try / catch']],lang:'JavaScript',c:`function counter() {
  let count = 0;                 // remembered by the closure
  return () => ++count;
}
const next = counter();
next(); next();                  // 2

async function load() {
  try {
    const res = await fetch("/api/products");
    return await res.json();
  } catch (err) { console.error(err); }
}`}
]}]],
['py','py-oop',[
{id:'py-core',title:'Generators, decorators and context managers',
nodes:{data:[0,1,'Big file','10 GB of logs','doc'],gen:[1,1,'Generator','yields lines','gear'],dec:[2,0,'Decorator','wraps a function','gear'],ctx:[2,2,'Context manager','with … as','lock'],fn:[3,1,'Your function','business logic','server'],out:[4,1,'Result','low memory','db']},
edges:[['data','gen'],['gen','fn'],['dec','fn'],['ctx','fn'],['fn','out']],
steps:[
{t:'Pythonic basics',d:'Interviewers look for idiomatic Python: comprehensions, unpacking, dictionaries and sets used well. And they love one trap: a mutable default argument is shared between calls.',hi:['fn'],path:['gen','fn'],w:['Comprehensions instead of manual loops.','Sets for fast membership tests.','Never use a list or dict as a default argument.'],n:[['Lookup in set','O(1)'],['Trap','mutable defaults'],['Style','PEP 8']],lang:'Python',c:`squares = [x * x for x in range(10) if x % 2 == 0]
counts = {w: len(w) for w in ["api", "cache"]}

def add_item(item, items=None):   # not items=[]
    items = items or []
    items.append(item)
    return items`},
{t:'Generators',d:'A generator produces values one at a time with yield, instead of building a whole list in memory. You can process a 10 GB log file line by line using almost no memory.',hi:['data','gen'],path:['data','gen','fn'],w:['yield pauses and resumes the function.','Values are produced lazily, on demand.','Generator expressions use () instead of [].'],n:[['Memory','constant'],['Keyword','yield'],['Lazy','yes']],lang:'Python',c:`def errors(path):
    with open(path) as f:
        for line in f:              # one line at a time
            if "ERROR" in line:
                yield line

for e in errors("app.log"):
    print(e)`},
{t:'Decorators',d:'A decorator wraps a function to add behaviour, such as timing, logging, caching or checking permissions, without changing the function itself. @app.get in FastAPI is a decorator.',hi:['dec','fn'],path:['dec','fn'],w:['A function that takes and returns a function.','functools.wraps keeps the original name.','Used everywhere in web frameworks.'],n:[['Syntax','@name'],['Uses','log · cache · auth'],['Helper','functools.wraps']],lang:'Python',c:`import time, functools

def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - start:.3f}s")
        return result
    return wrapper

@timed
def report(): ...`},
{t:'Context managers',d:'with guarantees cleanup, such as closing a file, releasing a lock or committing a database transaction, even if an error happens in the middle.',hi:['ctx','out'],path:['ctx','fn','out'],w:['with = setup + guaranteed cleanup.','Files, locks, DB sessions, temp dirs.','contextlib.contextmanager makes your own.'],n:[['Keyword','with'],['Cleanup','always runs'],['Make one','@contextmanager']],lang:'Python',c:`from contextlib import contextmanager

@contextmanager
def transaction(db):
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise

with transaction(db) as t:
    t.execute("UPDATE accounts ...")`}
]}]],
['sd','sd-scale',[
{id:'sd-shard',title:'Replication, sharding and CAP',
nodes:{app:[0,1,'App servers','reads · writes','server'],rt:[1,1,'Shard router','hash(user_id)','gear'],s1:[3,0,'Shard A','users A–H','db'],s2:[3,1,'Shard B','users I–P','db'],s3:[3,2,'Shard C','users Q–Z','db'],rep:[4,0,'Replica A','copy of A','db']},
edges:[['app','rt'],['rt','s1'],['rt','s2'],['rt','s3'],['s1','rep']],
steps:[
{t:'Replication',d:'Replication keeps copies of the same data on several machines. Copies serve reads and take over if the primary fails. Synchronous replication is safer; asynchronous is faster but may lose the latest writes.',hi:['s1','rep'],path:['s1','rep'],w:['More copies = more read capacity.','Failover keeps the system up.','Async replicas can lag slightly.'],n:[['Purpose','reads · failover'],['Safer','synchronous'],['Faster','asynchronous']]},
{t:'Sharding',d:'When one database cannot hold all the data or writes, split it: each shard stores part of the data, chosen by a shard key such as user_id. The router sends each request to the right shard.',hi:['rt','s2'],path:['app','rt','s2'],w:['Each shard holds a slice of the data.','Writes scale with the number of shards.','Cross-shard queries become hard.'],n:[['Splits','data'],['Key','e.g. user_id'],['Cost','complex joins']]},
{t:'Choosing a shard key',d:'A good key spreads data and traffic evenly. Sharding by country puts most Indian users on one shard: a hotspot. Hash-based keys spread evenly; consistent hashing makes adding shards cheaper.',hi:['s1','s3'],path:[['rt','s1'],['rt','s3']],w:['Avoid hotspots.','Hash keys spread evenly; range keys keep order.','Consistent hashing reduces data movement.'],n:[['Goal','even spread'],['Avoid','hotspots'],['Tool','consistent hashing']]},
{t:'CAP and consistency',d:'If the network splits machines apart, a distributed system must choose: stay consistent (refuse some requests) or stay available (maybe return stale data). Payments choose consistency; social feeds often choose availability.',hi:['s1','rep','app'],path:[['s1','rep'],['app','rt','s1']],w:['C: everyone sees the same data.','A: every request gets an answer.','Eventual consistency: copies agree after a while.'],n:[['Partition','unavoidable'],['Payments','consistency'],['Feeds','availability']]}
]},
{id:'sd-url',title:'Design a URL shortener',
nodes:{u:[0,1,'User','long URL','user'],api:[1,1,'API','POST /shorten','server'],idg:[2,0,'ID generator','base62','gear'],cache:[2,2,'Cache','hot links','db'],db:[3,1,'Database','code → URL','db'],an:[4,1,'Analytics','click events','queue']},
edges:[['u','api'],['api','idg'],['api','cache'],['idg','db'],['cache','db'],['api','db'],['db','an']],
steps:[
{t:'Clarify and estimate',d:'Start every design round with questions and numbers. Say 100 million new links a month and 100 reads per write. A 7-character base62 code gives 62⁷ ≈ 3.5 trillion combinations, plenty for years.',hi:['u','api'],path:['u','api'],w:['Ask: custom aliases? expiry? analytics?','Reads far outnumber writes.','Estimate storage: ~500 bytes × 100M/month.'],n:[['Writes','~40 / sec'],['Reads','~4,000 / sec'],['Codes','62⁷ ≈ 3.5T']]},
{t:'Create short links',d:'Generate a unique ID, for example from a counter or random bytes, encode it in base62, and store code → URL in the database. Check for collisions if IDs are random.',hi:['idg','db'],path:['api','idg','db'],w:['Counter + base62: short, no collisions.','Random: check before saving.','Key-value stores fit this data well.'],n:[['Encoding','base62'],['Length','7 chars'],['Store','key-value']],lang:'Python',c:`ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def base62(n):
    s = ""
    while n:
        n, r = divmod(n, 62)
        s = ALPHABET[r] + s
    return s or "0"`},
{t:'Redirect fast',d:'Most traffic is redirects, so serve popular codes from a cache. Return 301 (permanent, browsers cache it) or 302 (temporary, every click reaches you, which is better for analytics).',hi:['cache','api'],path:['u','api','cache','api','u'],w:['Cache the hottest links in Redis.','301 = fewer hits; 302 = full analytics.','Put redirects close to users (edge/CDN).'],n:[['Cache hit','~1 ms'],['301','cached by browser'],['302','counted every time']]},
{t:'Scale and extras',d:'Send click events to a queue for analytics instead of slowing redirects. Add rate limiting against abuse, expiry, custom aliases, and shard the database by code when it grows.',hi:['db','an'],path:['db','an'],w:['Async analytics via a queue.','Rate-limit link creation.','Shard by the short code.'],n:[['Analytics','queue'],['Abuse','rate limits'],['Growth','sharding']]}
]}]],
['ops',null,[
{id:'ops-cicd',title:'CI/CD pipelines',
nodes:{dev:[0,1,'Developer','git push','user'],repo:[1,1,'GitHub','pull request','cloud'],test:[2,0,'Test job','lint · unit · scan','gear'],build:[2,2,'Build job','Docker image','server'],reg:[3,1,'Registry','versioned images','db'],stg:[4,0,'Staging','auto deploy','cloud'],prod:[4,2,'Production','approved deploy','cloud']},
edges:[['dev','repo'],['repo','test'],['repo','build'],['test','build'],['build','reg'],['reg','stg'],['reg','prod']],
steps:[
{t:'What a pipeline is',d:'A CI/CD pipeline runs automatically on every push or pull request. It is a series of jobs (test, build, deploy) made of steps, executed on machines called runners.',hi:['dev','repo'],path:['dev','repo'],w:['CI: integrate and test every change.','CD: always deployable, often auto-deployed.','Pipelines live as code in the repo.'],n:[['Trigger','push · PR'],['Unit','job → steps'],['Runs on','runners']]},
{t:'Test first, fail fast',d:'The first job lints the code, runs unit tests and scans for vulnerabilities. If anything fails, the pipeline stops and the pull request cannot be merged.',hi:['test'],path:['repo','test'],w:['Fast checks first.','Block merges on failure.','Cache dependencies to save minutes.'],n:[['Checks','lint · tests · scan'],['On fail','stop'],['Speed','cache deps']],lang:'YAML (GitHub Actions)',c:`name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: pytest -q`},
{t:'Build and publish',d:'After tests pass, build a Docker image, tag it with the commit SHA and push it to a registry. The same image moves through every environment, so what you tested is what you ship.',hi:['build','reg'],path:['repo','build','reg'],w:['Build once, deploy many times.','Tag = commit SHA for traceability.','Layer caching makes builds fast.'],n:[['Artifact','Docker image'],['Tag','commit SHA'],['Store','registry']]},
{t:'Deploy with gates',d:'Deploy automatically to staging, run smoke tests, then require an approval for production. Secrets come from the CI environment, never the repo. Rolling back means redeploying the previous tag.',hi:['stg','prod'],path:[['reg','stg'],['reg','prod']],w:['Staging mirrors production.','Manual approval for prod (or full automation with good tests).','Rollback = previous image tag.'],n:[['Staging','automatic'],['Production','approved'],['Rollback','previous tag']]}
]},
{id:'ops-iac',title:'Infrastructure as Code with Terraform',
nodes:{git:[0,0,'Git + review','pull request','cloud'],code:[0,1,'main.tf','desired infra','doc'],plan:[1,1,'terraform plan','preview changes','gear'],apply:[2,1,'terraform apply','make changes','server'],state:[2,2,'State file','what exists','db'],cloud:[4,1,'Cloud','VPC · DB · VMs','cloud']},
edges:[['git','code'],['code','plan'],['plan','apply'],['plan','state'],['apply','state'],['apply','cloud']],
steps:[
{t:'Why Infrastructure as Code',d:'Clicking around a cloud console is slow, error-prone and impossible to review. With IaC, servers, networks and databases are described in code, versioned in Git and reviewed like any other change.',hi:['git','code'],path:['git','code'],w:['Repeatable: same code → same infra.','Reviewable in pull requests.','Easy to recreate an environment.'],n:[['Tool','Terraform'],['Language','HCL'],['Stored in','Git']],lang:'HCL (Terraform)',c:`resource "aws_s3_bucket" "assets" {
  bucket = "preplab-assets"
}

resource "aws_db_instance" "main" {
  engine         = "postgres"
  instance_class = "db.t3.micro"
}`},
{t:'Plan before you change',d:'terraform plan compares your code with the recorded state and the real cloud, then shows exactly what will be created (+), changed (~) or destroyed (-). Always read the plan.',hi:['plan','state'],path:['code','plan','state'],w:['No surprises: preview every change.','Watch for unexpected destroys.','Post the plan in the pull request.'],n:[['Create','+'],['Change','~'],['Destroy','-']]},
{t:'Apply and manage state',d:'terraform apply makes the changes and records them in the state file. Teams keep state remotely (for example in S3 with locking) so two people cannot change infrastructure at once.',hi:['apply','state','cloud'],path:['plan','apply','cloud'],w:['Remote state + locking for teams.','Never edit state by hand.','Drift = someone changed infra outside code.'],n:[['State','remote'],['Locking','required'],['Drift','detect · fix']]},
{t:'Modules and environments',d:'Wrap repeated pieces in modules and reuse them for dev, staging and production with different variables. Alternatives include Pulumi, CloudFormation and Bicep; Ansible handles server configuration.',hi:['apply'],path:[['apply','state'],['apply','cloud']],w:['Modules = reusable building blocks.','One config per environment.','Terraform provisions; Ansible configures.'],n:[['Reuse','modules'],['Envs','dev · stg · prod'],['Config mgmt','Ansible']]}
]},
{id:'ops-deploy',title:'Deployment strategies',
nodes:{lb:[0,1,'Load balancer','routes traffic','server'],blue:[2,0,'Blue (v1)','current version','server'],green:[2,2,'Green (v2)','new version','server'],can:[3,1,'Canary (v2)','5% of traffic','server'],mon:[4,1,'Metrics','errors · latency','doc'],flag:[4,2,'Feature flag','turn on / off','gear']},
edges:[['lb','blue'],['lb','green'],['lb','can'],['can','mon'],['green','mon'],['mon','flag']],
steps:[
{t:'Rolling deployment',d:'Replace old instances with new ones a few at a time. No extra servers are needed and there is no downtime, but for a while both versions serve traffic together. It is the Kubernetes default.',hi:['lb','blue','green'],path:['lb','blue','lb','green'],w:['Gradual, no downtime.','Two versions live at once.','Rollback is another rolling update.'],n:[['Extra cost','none'],['Downtime','zero'],['Default in','Kubernetes']]},
{t:'Blue-green',d:'Run two full environments. Deploy v2 to green, test it, then switch the load balancer from blue to green in one move. If something breaks, switch back instantly.',hi:['blue','green'],path:[['lb','blue'],['lb','green']],w:['Instant switch and instant rollback.','Needs double the infrastructure briefly.','Database changes must work with both versions.'],n:[['Switch','instant'],['Rollback','instant'],['Cost','2× briefly']]},
{t:'Canary release',d:'Send a small slice of traffic, say 5%, to the new version and watch error rates and latency. If metrics stay healthy, increase step by step to 100%; if not, pull it back.',hi:['can','mon'],path:['lb','can','mon'],w:['Real users test it, with limited risk.','Automate the decision with metrics.','Tools: Argo Rollouts, Flagger, cloud LBs.'],n:[['Start','~5%'],['Watch','errors · p95'],['Then','25 → 50 → 100%']]},
{t:'Feature flags and safe rollbacks',d:'Feature flags ship code turned off and switch it on later, even for specific users. Keep database migrations backward compatible so you can always roll the code back.',hi:['flag','mon'],path:['mon','flag'],w:['Deploy ≠ release.','Kill switch for risky features.','Expand → migrate → contract for DB changes.'],n:[['Deploy','code goes live'],['Release','users see it'],['DB','backward compatible']]}
]},
{id:'ops-sre',title:'SRE: reliability, SLOs and incidents',
nodes:{users:[0,1,'Users','expect it to work','user'],sli:[1,1,'SLI','measured 99.95%','doc'],slo:[2,1,'SLO','target 99.9%','doc'],eb:[3,0,'Error budget','0.1% to spend','gear'],inc:[3,2,'Incident','page on-call','lock'],pm:[4,1,'Post-mortem','blameless','doc']},
edges:[['users','sli'],['sli','slo'],['slo','eb'],['slo','inc'],['eb','pm'],['inc','pm']],
steps:[
{t:'SLI, SLO and SLA',d:'An SLI is what you measure (successful requests). An SLO is your target (99.9%). An SLA is the promise in a contract, with penalties. 99.9% over 30 days allows about 43 minutes of downtime.',hi:['sli','slo'],path:['users','sli','slo'],w:['Measure what users feel.','SLO stricter than SLA, so you have a buffer.','Each extra 9 costs much more.'],n:[['99.9%','~43 min / month'],['99.99%','~4 min / month'],['SLA','contract']]},
{t:'Error budgets',d:'If the target is 99.9%, you may "spend" 0.1% failure. Budget left? Ship features faster. Budget burned? Pause risky releases and invest in reliability. It turns arguments into data.',hi:['eb'],path:['slo','eb'],w:['Balances speed and stability.','Agreed by product and engineering.','Alert on burn rate, not single errors.'],n:[['Budget','100% − SLO'],['Left','ship faster'],['Burned','fix reliability']]},
{t:'Handle incidents',d:'When an alert fires, the on-call engineer acknowledges it, mitigates first (rollback, scale up, fail over), communicates status, and only then digs for the root cause.',hi:['inc'],path:['slo','inc'],w:['Mitigate first, investigate second.','One incident commander coordinates.','Regular status updates to stakeholders.'],n:[['First','mitigate'],['Lead','incident commander'],['Comms','status updates']]},
{t:'Learn without blame',d:'After an incident, write a blameless post-mortem: timeline, impact, root cause and action items. Reduce toil, the repetitive manual work, by automating it.',hi:['pm'],path:[['eb','pm'],['inc','pm']],w:['Blame systems, not people.','Track action items to completion.','Automate repetitive fixes (toil).'],n:[['Doc','post-mortem'],['Culture','blameless'],['Reduce','toil']]}
]}]],
['sec',null,[
{id:'sec-crypto',title:'Cryptography basics',
nodes:{msg:[0,1,'Message','plain text','doc'],hash:[1,0,'Hash','SHA-256','gear'],asym:[1,2,'Asymmetric','public + private','lock'],sym:[2,1,'Symmetric','AES · one key','lock'],sig:[3,2,'Signature','proves sender','doc'],cipher:[4,1,'Ciphertext','unreadable','doc']},
edges:[['msg','hash'],['msg','sym'],['msg','asym'],['asym','sym'],['sym','cipher'],['asym','sig']],
steps:[
{t:'Hashing',d:'A hash function turns any input into a fixed-size fingerprint. It is one-way, and changing one character changes the whole hash. Used to check file integrity and, with salt and a slow algorithm, to store passwords.',hi:['msg','hash'],path:['msg','hash'],w:['One-way: cannot be reversed.','Same input → same hash.','Passwords: Argon2 / bcrypt, never plain SHA-256.'],n:[['Example','SHA-256'],['Reversible','no'],['Passwords','Argon2 · bcrypt']],lang:'Python',c:`import hashlib
hashlib.sha256(b"hello").hexdigest()
# '2cf24dba5fb0a30e26e83b2ac5b9e29e...'
hashlib.sha256(b"hellO").hexdigest()
# completely different hash`},
{t:'Symmetric encryption',d:'One secret key both encrypts and decrypts. It is very fast, so it protects almost all data in transit and at rest. The hard part is sharing the key safely.',hi:['sym','cipher'],path:['msg','sym','cipher'],w:['Same key on both sides.','AES-GCM is the common choice.','Problem: how do both sides get the key?'],n:[['Keys','1 shared'],['Speed','fast'],['Algorithm','AES-GCM']]},
{t:'Asymmetric encryption',d:'A key pair: anyone can use the public key to encrypt, but only the private key can decrypt. It is slow, so TLS uses it to agree on a symmetric key, then switches to fast symmetric encryption.',hi:['asym','sym'],path:['msg','asym','sym','cipher'],w:['Public key: share freely.','Private key: never leaves the owner.','RSA and elliptic-curve (ECC) are common.'],n:[['Keys','public + private'],['Speed','slow'],['Used for','key exchange']]},
{t:'Signatures and certificates',d:'To sign, hash the message and encrypt the hash with your private key. Anyone can verify it with your public key, proving who sent it and that it was not changed. Certificates are signed statements binding a public key to a domain.',hi:['sig','asym'],path:['asym','sig'],w:['Signatures prove origin and integrity.','Certificates power HTTPS.','JWTs can be signed (HS256 or RS256).'],n:[['Sign with','private key'],['Verify with','public key'],['Used in','TLS · JWT · code signing']]}
]},
{id:'sec-oauth',title:'OAuth 2.0 and single sign-on',
nodes:{user:[0,1,'User','"Sign in with…"','user'],app:[1,1,'Your app','OAuth client','browser'],idp:[3,0,'Auth server','Google · Okta','lock'],tok:[3,1,'Tokens','access + ID','doc'],api:[3,2,'Resource API','user data','server']},
edges:[['user','app'],['app','idp'],['idp','tok'],['tok','app'],['app','api']],
steps:[
{t:'Why OAuth exists',d:'OAuth lets an app access a limited part of your account without ever seeing your password. "Sign in with Google" is OAuth plus OpenID Connect (OIDC), which adds who you are.',hi:['user','app','idp'],path:['user','app','idp'],w:['No password sharing with third parties.','Scopes limit what the app can do.','SSO: one login for many apps.'],n:[['Authorisation','OAuth 2.0'],['Identity','OIDC'],['Limits','scopes']]},
{t:'Authorization code flow',d:'The app redirects you to the auth server. You log in and consent, the server redirects back with a short-lived code, and the app’s backend exchanges that code for tokens. PKCE protects the exchange.',hi:['app','idp','tok'],path:['app','idp','tok','app'],w:['Code is exchanged server-side.','PKCE is required for public clients (SPA, mobile).','The implicit flow is deprecated.'],n:[['Flow','auth code + PKCE'],['Code life','very short'],['Avoid','implicit flow']]},
{t:'The three tokens',d:'The access token calls APIs and expires quickly. The refresh token gets new access tokens. The ID token (OIDC) tells the app who the user is.',hi:['tok'],path:['idp','tok'],w:['Access token: short-lived, has scopes.','Refresh token: long-lived, store securely.','ID token: identity, not for calling APIs.'],n:[['Access','minutes'],['Refresh','days'],['ID token','who you are']]},
{t:'Call APIs safely',d:'Send the access token as a Bearer header. APIs must check the signature, expiry, issuer and audience. Common mistakes: tokens in URLs, skipping audience checks, and storing tokens where scripts can read them.',hi:['api'],path:['app','api'],w:['Authorization: Bearer <token>.','Validate iss, aud, exp every time.','Never put tokens in query strings.'],n:[['Header','Bearer'],['Validate','iss · aud · exp'],['Never','tokens in URLs']]}
]},
{id:'sec-cloud',title:'Cloud and container security',
nodes:{dev:[0,1,'Code + IaC','scanned in CI','doc'],img:[1,1,'Container image','minimal · scanned','server'],reg:[2,0,'Registry','signed images','db'],k8s:[2,2,'Kubernetes','RBAC · policies','cloud'],iam:[3,0,'IAM','least privilege','lock'],net:[3,2,'Network','private subnets','cloud'],log:[4,1,'Audit logs','who did what','doc']},
edges:[['dev','img'],['img','reg'],['img','k8s'],['reg','iam'],['k8s','net'],['iam','log'],['net','log']],
steps:[
{t:'Shared responsibility',d:'The cloud provider secures the data centres and hardware. You secure everything you configure: identities, networks, data, code and containers. Most cloud breaches come from misconfiguration.',hi:['dev'],path:['dev','img'],w:['Provider: security of the cloud.','You: security in the cloud.','Top risk: misconfiguration, like public buckets.'],n:[['Provider','hardware · facilities'],['You','config · data · access'],['Top risk','misconfiguration']]},
{t:'Secure container images',d:'Start from a minimal base image, run as a non-root user, scan for known vulnerabilities (for example with Trivy) and sign images. Never bake secrets into an image.',hi:['img','reg'],path:['img','reg'],w:['Smaller image = smaller attack surface.','Scan in CI and block critical CVEs.','Secrets come from the runtime, not the image.'],n:[['Base','slim · distroless'],['User','non-root'],['Scan','Trivy · Grype']],lang:'Dockerfile',c:`FROM python:3.12-slim
RUN useradd --create-home app
WORKDIR /home/app
COPY --chown=app . .
USER app                       # never run as root
CMD ["python", "main.py"]`},
{t:'Identity and network',d:'Use IAM roles instead of long-lived access keys, grant least privilege, and keep databases in private subnets reachable only from your app. Block public access to storage by default.',hi:['iam','net'],path:[['reg','iam'],['img','k8s','net']],w:['Roles, not long-lived keys.','Private subnets for data stores.','Security groups allow only needed ports.'],n:[['Access','IAM roles'],['Data','private subnets'],['Storage','block public']]},
{t:'Detect and audit',d:'Turn on audit logs (who did what, when), threat detection and posture scanning that flags risky settings. In Kubernetes, use RBAC and network policies so pods only talk to what they need.',hi:['log'],path:[['iam','log'],['net','log']],w:['Audit logs: CloudTrail and equivalents.','Posture management finds misconfigurations.','K8s: RBAC + network policies.'],n:[['Audit','cloud logs'],['Posture','CSPM'],['K8s','RBAC · policies']]}
]},
{id:'sec-appsec',title:'Secure development: threat modelling and testing',
nodes:{design:[0,1,'Design','threat model','doc'],code:[1,1,'Code','secure coding','doc'],sast:[2,0,'SAST','scan source','gear'],sca:[2,2,'Dependency scan','known CVEs','gear'],dast:[3,1,'DAST','attack running app','lock'],pt:[4,1,'Pen test','human expert','user']},
edges:[['design','code'],['code','sast'],['code','sca'],['sast','dast'],['sca','dast'],['dast','pt']],
steps:[
{t:'Threat modelling',d:'Before coding, ask what could go wrong. STRIDE is a checklist: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege. Fixing design flaws early is far cheaper.',hi:['design'],path:['design','code'],w:['Draw the data flow, mark trust boundaries.','Walk through STRIDE for each part.','Record mitigations as tickets.'],n:[['Method','STRIDE'],['When','design phase'],['Output','mitigations']]},
{t:'Scan your own code',d:'Static analysis (SAST) reads source code for risky patterns like SQL built from strings. Secret scanning catches API keys before they are pushed. Both run on every pull request.',hi:['code','sast'],path:['code','sast'],w:['Tools: Semgrep, CodeQL, SonarQube.','Secret scanning: gitleaks, GitHub push protection.','Tune rules to avoid alert fatigue.'],n:[['Type','SAST'],['Runs','every PR'],['Also','secret scanning']]},
{t:'Scan your dependencies',d:'Most code you ship is open-source libraries. Software composition analysis (SCA) flags packages with known vulnerabilities, and an SBOM lists everything inside your app.',hi:['sca'],path:['code','sca'],w:['Dependabot / Renovate keep packages updated.','SBOM = ingredient list of your software.','Supply-chain attacks target popular packages.'],n:[['Type','SCA'],['List','SBOM'],['Update','Dependabot']]},
{t:'Test the running app',d:'Dynamic testing (DAST) attacks the running application from outside, like an attacker would. Penetration testers then dig deeper by hand. Bug bounties invite outside researchers.',hi:['dast','pt'],path:[['sast','dast','pt'],['sca','dast']],w:['DAST tools: OWASP ZAP, Burp Suite.','Pen test before big launches.','Shift left: find issues early, cheaply.'],n:[['Automated','DAST'],['Manual','pen test'],['Ongoing','bug bounty']]}
]},
{id:'sec-soc',title:'Monitoring, SOC and incident response',
nodes:{src:[0,1,'Log sources','servers · apps','server'],siem:[1,1,'SIEM','collect · correlate','db'],alert:[2,1,'Alert','suspicious login','lock'],soc:[3,1,'SOC analyst','triage','user'],cont:[4,0,'Contain','isolate · revoke','lock'],rec:[4,2,'Recover','restore · patch','server']},
edges:[['src','siem'],['siem','alert'],['alert','soc'],['soc','cont'],['soc','rec']],
steps:[
{t:'Collect logs centrally',d:'A Security Operations Centre (SOC) can only defend what it can see. Authentication logs, firewalls, endpoint agents (EDR) and cloud audit logs all flow into a SIEM.',hi:['src','siem'],path:['src','siem'],w:['Centralise, timestamp, retain.','EDR watches laptops and servers.','Cloud audit logs are essential.'],n:[['Platform','SIEM'],['Endpoints','EDR'],['Retention','months']]},
{t:'Detect suspicious patterns',d:'Detection rules correlate events: 50 failed logins followed by a success from a new country is suspicious. Mapping detections to MITRE ATT&CK shows which attacker techniques you cover.',hi:['siem','alert'],path:['siem','alert'],w:['Correlate across sources.','Map rules to MITRE ATT&CK.','Tune to reduce false positives.'],n:[['Framework','MITRE ATT&CK'],['Example','impossible travel'],['Problem','alert fatigue']]},
{t:'Triage alerts',d:'Analysts decide whether an alert is a true or false positive, rate its severity and escalate real incidents. Clear playbooks make this fast and consistent.',hi:['soc'],path:['alert','soc'],w:['True vs false positive.','Severity drives response time.','Playbooks for common alerts.'],n:[['Tier 1','triage'],['Tier 2/3','investigate'],['Guide','playbooks']]},
{t:'Respond and recover',d:'Follow the incident response life cycle: prepare, detect and analyse, contain (isolate machines, revoke credentials), eradicate, recover, and review lessons learned.',hi:['cont','rec'],path:[['soc','cont'],['soc','rec']],w:['Contain first to stop the spread.','Preserve evidence for analysis.','Review and improve afterwards.'],n:[['Model','NIST life cycle'],['First','contain'],['Last','lessons learned']]}
]}]],
['qa','qa-manual',[
{id:'qa-perf',title:'API and performance testing',
nodes:{tests:[0,0,'API tests','Postman · pytest','doc'],load:[0,2,'Load test','k6 · JMeter','gear'],api:[2,1,'API','under test','server'],db:[3,2,'Database','test data','db'],mon:[4,1,'Metrics','p95 · errors','doc']},
edges:[['tests','api'],['load','api'],['api','db'],['api','mon']],
steps:[
{t:'Functional API tests',d:'Check each endpoint for the right status code, response shape, authentication and error handling, including edge cases like missing fields and very long input.',hi:['tests','api'],path:['tests','api'],w:['Positive and negative cases.','Check auth: 401 without token, 403 without permission.','Validate the response schema.'],n:[['Tools','Postman · pytest'],['Check','status · body · auth'],['Also','edge cases']],lang:'Python',c:`import requests

def test_get_order_requires_auth():
    r = requests.get(f"{BASE}/orders/1")
    assert r.status_code == 401

def test_create_order():
    r = requests.post(f"{BASE}/orders", json={"product_id": 7, "qty": 1},
                      headers=AUTH)
    assert r.status_code == 201
    assert r.json()["qty"] == 1`},
{t:'Control your test data',d:'Reliable API tests create the data they need and clean up after themselves, so they pass in any order. Contract tests make sure the API still matches what clients expect.',hi:['api','db'],path:['api','db'],w:['Setup and teardown per test.','No dependence on test order.','Contract tests catch breaking changes.'],n:[['Data','per test'],['Order','independent'],['Contracts','schema checks']]},
{t:'Load testing',d:'A load test simulates many users at once and measures response times, throughput and errors. Look at p95 latency (95% of requests are faster than this), not just the average.',hi:['load','api','mon'],path:['load','api','mon'],w:['Ramp users up gradually.','Watch p95/p99, not averages.','Test in a production-like environment.'],n:[['Tool','k6 · JMeter'],['Key metric','p95 latency'],['Also','error rate']],lang:'JavaScript (k6)',c:`import http from "k6/http";
export const options = {
  stages: [{ duration: "1m", target: 100 }],     // ramp to 100 users
  thresholds: { http_req_duration: ["p(95)<300"] },
};
export default function () {
  http.get("https://staging.example.com/api/products");
}`},
{t:'Types of performance tests',d:'Load tests check expected traffic, stress tests push past it to find the breaking point, spike tests check sudden bursts, and soak tests run for hours to find memory leaks.',hi:['mon'],path:[['load','api'],['api','mon']],w:['Load: normal peak.','Stress: beyond the limit.','Soak: long runs reveal leaks.'],n:[['Load','expected peak'],['Stress','breaking point'],['Soak','hours']]}
]}]]
],
practiceAdd:{
ops:{quiz:[['What does terraform plan do?',['Deletes infrastructure','Shows what will change without changing anything','Builds Docker images','Runs tests'],1,'Always review the plan before apply.'],['Which strategy sends a small % of users to the new version first?',['Blue-green','Canary','Rolling','Recreate'],1,'Canary releases limit the blast radius.'],['99.9% availability over 30 days allows roughly…',['4 minutes','43 minutes','7 hours','1 day'],1,'0.1% of 43,200 minutes ≈ 43 minutes.'],['Which command follows a log file live?',['cat -n','tail -f','ls -la','chmod +x'],1,'tail -f prints new lines as they are written.']],
iq:[['Walk me through your ideal CI/CD pipeline.','On every PR: lint, unit tests, security and dependency scans. On merge: build an image tagged with the commit SHA, push to a registry, deploy to staging, run smoke tests, then promote to production with approval or canary, with automatic rollback on bad metrics.'],['What is configuration drift and how do you prevent it?','When real infrastructure no longer matches the code, usually from manual changes. Prevent it with IaC for everything, restricted console access, and regular plan runs that detect differences.'],['What is an error budget?','The amount of unreliability your SLO allows (100% minus the SLO). While budget remains, teams ship faster; when it is used up, they focus on reliability.']]},
sec:{quiz:[['Which is used to safely store passwords?',['Base64','AES with a shared key','A slow salted hash like Argon2','Plain SHA-256'],2,'Slow salted hashes make cracking expensive.'],['In OAuth, the ID token tells the app…',['Which APIs it may call','Who the user is','The user’s password','The server’s IP'],1,'ID tokens come from OpenID Connect and describe the user.'],['SAST scans…',['The running app from outside','Source code for risky patterns','Network traffic','Cloud bills'],1,'DAST tests the running app; SAST reads the code.'],['First priority during an active security incident?',['Write the report','Contain the threat','Blame someone','Delete all logs'],1,'Containment stops further damage; keep evidence.']],
iq:[['Explain OAuth 2.0 authorization code flow with PKCE.','The app redirects the user to the authorisation server with a code challenge; after login and consent, it receives a short-lived code, then exchanges the code plus the code verifier for tokens on the back channel. PKCE stops intercepted codes being used.'],['What is STRIDE?','A threat-modelling checklist: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege.'],['How would you secure a container in production?','Minimal base image, non-root user, image scanning and signing, no baked-in secrets, read-only filesystem where possible, resource limits, and network policies.']]},
sd:{quiz:[['Sharding mainly helps with…',['Read caching','Scaling writes and storage','Encrypting data','Logging'],1,'Each shard holds part of the data.'],['In CAP, during a network partition you choose between…',['Cost and speed','Consistency and availability','SQL and NoSQL','Reads and writes'],1,'Partition tolerance is required, so pick C or A.']],
iq:[['How would you design a URL shortener?','Clarify scale, generate unique base62 codes, store code→URL in a key-value store, cache hot codes, return 301/302 redirects, send clicks to a queue for analytics, add rate limiting and shard by code as it grows.']]},
fe:{iq:[['What does this print: console.log(1); setTimeout(()=>console.log(2)); Promise.resolve().then(()=>console.log(3)); console.log(4)?','1, 4, 3, 2. Synchronous code first, then microtasks (promises), then tasks (timers).']]},
cs:{iq:[['Explain the SOLID principles briefly.','Single responsibility, Open/closed, Liskov substitution, Interface segregation and Dependency inversion: guidelines that keep classes focused, extensible and loosely coupled.']]},
qa:{iq:[['What is the difference between load and stress testing?','Load testing checks behaviour at expected peak traffic; stress testing pushes beyond it to find the breaking point and how the system fails and recovers.']]}
},
roleAdd:{
fe:{path:['fd-net','fd-git','fe-load','fe-js','fe-react','fe-css','fe-perf','be-api','be-auth','sec-web','cs-design','qa-pyramid','dsa-bigo','dsa-array','dsa-stack','hr-intro','hr-star','p:fe','p:dsa']},
be:{path:['fd-net','fd-git','fd-linux','be-request','be-auth','be-sql','be-api','be-ws','be-docker','be-micro','py-run','py-core','py-async','cs-dbms','cs-os','cs-design','sd-scale','sd-shard','sd-url','sec-web','sec-oauth','dsa-bigo','dsa-array','dsa-tree','dsa-graph','dsa-dp','hr-star','p:be','p:sd','p:dsa']},
fs:{path:['fd-git','fe-load','fe-js','fe-react','fe-css','be-request','be-auth','be-sql','be-api','be-docker','ops-cicd','sd-scale','sd-url','sec-web','qa-pyramid','cap-tutor','dsa-bigo','dsa-array','hr-intro','hr-offer','p:fe','p:be','p:cap']},
devops:{path:['fd-net','fd-linux','fd-git','cs-net','cs-os','be-docker','ops-cloud','ops-cicd','ops-iac','ops-k8s','ops-deploy','ops-mon','ops-sre','sd-scale','sd-shard','be-micro','sec-https','sec-cloud','sec-acct','qa-perf','hr-star','p:ops','p:sec','p:cs'],
 q:[['What happens when you run kubectl apply?','kubectl sends the manifest to the API server, which validates and stores it in etcd; controllers notice the desired state, the scheduler places pods on nodes, and kubelets on those nodes start the containers.'],['Liveness vs readiness probes?','Liveness restarts a container that is stuck; readiness removes a pod from load balancing until it is ready to serve traffic.'],['How do you handle a failed deployment?','Detect it through health checks and metrics, roll back to the previous image tag or shift traffic back, then investigate with logs and traces and add a test or alert to prevent repeats.'],['How do you reduce cloud costs?','Right-size instances, autoscale, use spot/preemptible for tolerant workloads, reserved or savings plans for steady load, delete idle resources, add storage lifecycle rules, and set budget alerts.'],['What is a reverse proxy?','A server like Nginx that receives client requests and forwards them to backend servers, adding TLS termination, load balancing, caching and rate limiting.'],['Explain Terraform state.','A file recording which real resources Terraform manages; stored remotely with locking for teams, it lets plan calculate differences between code and reality.']]},
data:{path:['py-run','py-oop','py-core','ml-pandas','ml-classic','ml-nn','be-sql','cs-dbms','llm-gpu','gen-emb','llm-eval','dsa-bigo','dsa-array','hr-star','p:ml','p:py']},
ai:{path:['py-core','py-async','be-request','llm-gen','llm-train','llm-prompt','llm-eval','llm-gpu','gen-rag','gen-emb','gen-tune','gen-safe','gen-multi','gen-voice','ag-loop','ag-mcp','ag-multi','sec-oauth','cap-tutor','dsa-bigo','hr-star','p:llm','p:gen','p:ag']},
mobile:{path:['mob-apps','mob-store','fe-js','fe-react','fe-perf','be-api','be-auth','be-ws','sec-oauth','sec-acct','qa-pyramid','dsa-bigo','dsa-array','hr-intro','hr-star','p:mob','p:fe']},
sec:{path:['fd-net','fd-linux','cs-net','cs-os','sec-https','sec-crypto','sec-web','sec-acct','sec-oauth','sec-cloud','sec-appsec','sec-soc','be-auth','gen-safe','ops-cloud','ops-mon','hr-star','p:sec','p:cs'],
 q:[['What is the difference between a vulnerability, a threat and a risk?','A vulnerability is a weakness; a threat is something that could exploit it; risk is the likelihood and impact of that happening.'],['How do digital signatures work?','The sender hashes the message and encrypts the hash with their private key; the receiver verifies it with the sender’s public key, proving origin and integrity.'],['What is a SIEM?','Security information and event management: a platform that collects logs from many sources, correlates them with detection rules and raises alerts for analysts.'],['IDS vs IPS?','An intrusion detection system alerts on suspicious traffic; an intrusion prevention system sits inline and can block it.'],['What is the MITRE ATT&CK framework?','A public catalogue of real attacker tactics and techniques, used to plan detections and measure coverage.'],['How would you investigate a suspicious login alert?','Check source IP, location and device, compare with the user’s normal behaviour, look for other activity from that session, contact the user, and if confirmed, revoke sessions, reset credentials and contain.']]},
qa:{path:['qa-pyramid','qa-manual','qa-perf','fe-load','be-request','be-api','be-sql','fd-git','fd-linux','be-docker','ops-cicd','sec-web','hr-intro','hr-star','p:qa','p:be']}
}
};

window.STACK_EXTRA7 = {
lessons: [
['be','be-request',[
{id:'be-middleware',title:'Middleware: the request pipeline',
nodes:{cl:[0,1,'Client','HTTP request','user'],log:[1,0,'Logger','request id · time','doc'],cors:[2,0,'CORS','allowed origins','lock'],auth:[3,0,'Auth','verify token','lock'],rl:[4,1,'Rate limiter','100 req / min','gear'],h:[3,2,'Route handler','POST /orders','server'],err:[1,2,'Error handler','catch · format','lock']},
edges:[['cl','log'],['log','cors'],['cors','auth'],['auth','rl'],['rl','h'],['h','err'],['err','cl']],
steps:[
{t:'What middleware is',d:'Middleware is code that runs on every request before it reaches your route handler, and often again on the way out. Like security checks at an airport, each layer checks or changes the request, then passes it to the next one.',hi:['log','cors','auth','rl'],path:['cl','log','cors','auth','rl','h'],w:['Runs for many routes, so you write it once.','Each one can pass the request on, change it, or stop it.','Express, FastAPI, Django, Spring and ASP.NET all use this idea.'],n:[['Runs','before + after handlers'],['Express','app.use()'],['FastAPI','@app.middleware']],lang:'JavaScript (Express)',c:`const express = require("express");
const app = express();

app.use((req, res, next) => {              // logging middleware
  const start = Date.now();
  res.on("finish", () =>
    console.log(req.method, req.url, res.statusCode, Date.now() - start, "ms"));
  next();                                   // hand over to the next layer
});

app.use(express.json());                    // body-parsing middleware
app.post("/orders", createOrder);           // the route handler runs last`},
{t:'Order matters',d:'Middleware runs in the order you register it. Logging goes first so every request is recorded, CORS before auth so browser preflight requests are not rejected, auth before your routes, and the error handler last so it can catch everything.',hi:['log','cors','auth'],path:['cl','log','cors','auth'],w:['Logger → CORS → body parser → auth → routes → errors.','Wrong order is a classic bug, e.g. auth blocking OPTIONS preflights.','Some middleware applies only to certain paths.'],n:[['First','logger'],['Before routes','auth'],['Last','error handler']],lang:'JavaScript (Express)',c:`const cors = require("cors");

app.use(requestLogger);
app.use(cors({ origin: "https://preplab-taupe.vercel.app" }));
app.use(express.json());
app.use("/api", requireAuth);   // only routes under /api need login
app.use("/api", rateLimit);
app.use("/api/orders", ordersRouter);
app.use(errorHandler);          // always last`},
{t:'Stop bad requests early',d:'Auth and rate-limiting middleware can end a request before the route handler ever runs: no token means 401, too many requests means 429. The handler stays focused on business logic and never sees the bad request.',hi:['auth','rl'],path:['auth','rl'],w:['Not calling next() ends the chain.','Attach data for later layers, e.g. req.user.','Same checks for every route, written once.'],n:[['No token','401'],['Too many','429 Too Many Requests'],['Pass on','next()']],lang:'JavaScript (Express)',c:`const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Login required" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);  // for later layers
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}`},
{t:'Work on the way back too',d:'Middleware can also act on the response: add security headers, compress the body, or measure how long the request took. In FastAPI, call_next runs the rest of the chain and hands you the response to modify.',hi:['h','cl'],path:['rl','h','err','cl'],w:['Timing headers help find slow endpoints.','Security headers: HSTS, CSP, X-Content-Type-Options.','Compression shrinks JSON responses.'],n:[['FastAPI','call_next'],['Add','headers · timing'],['Shrink','compression']],lang:'Python (FastAPI)',c:`import time
from fastapi import FastAPI, Request

app = FastAPI()

@app.middleware("http")
async def add_timing(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)              # run the rest of the chain
    ms = (time.perf_counter() - start) * 1000
    response.headers["X-Response-Time"] = f"{ms:.0f}ms"
    return response`},
{t:'Central error handling',d:'Instead of try/catch in every route, one error-handling middleware catches anything that goes wrong, logs the details with the request id, and returns a safe, consistent error to the client without leaking stack traces.',hi:['err'],path:['h','err','cl'],w:['Express error middleware has 4 arguments.','Log full details; show users a safe message.','Same error format for the whole API.'],n:[['Express','(err, req, res, next)'],['Users see','safe message'],['Logs keep','full details']],lang:'JavaScript (Express)',c:`app.use((err, req, res, next) => {          // 4 args = error handler
  console.error(req.id, err);               // full details in the logs
  res.status(err.status || 500).json({
    error: err.expose ? err.message : "Something went wrong",
  });
});`}
]}]]
],
practiceAdd:{
be:{quiz:[['In Express, what must middleware call to pass control to the next layer?',['return true','next()','res.end()','app.listen()'],1,'Without next(), or sending a response, the request just hangs.'],['Where should the error-handling middleware be registered?',['First','Before auth','Last, after all routes','Anywhere'],2,'It must come after the routes so it can catch their errors.']],
iq:[['What is middleware? Give examples.','Functions that run on requests before (and after) route handlers to handle cross-cutting concerns: logging, CORS, body parsing, authentication, rate limiting, compression, security headers and error handling.']]}
},
roleAdd:{
be:{path:['fd-net','fd-git','fd-linux','be-request','be-middleware','be-auth','be-sql','be-api','be-ws','be-docker','be-micro','py-run','py-core','py-async','unit-backend','unit-tdd','cs-dbms','cs-os','cs-design','sd-scale','sd-shard','sd-url','sec-web','sec-oauth','dsa-bigo','dsa-array','dsa-tree','dsa-graph','dsa-dp','hr-star','p:be','p:unit','p:sd','p:dsa'],
 q:[['Middleware vs route handler?','Middleware handles concerns shared by many routes (auth, logging, CORS, errors) and passes control on; the route handler contains the business logic for one specific endpoint.'],['How would you add request logging to every endpoint?','Register a logging middleware first that assigns a request id, records method, path, status and duration when the response finishes, and writes structured JSON logs.'],['Why does middleware order matter?','It runs in registration order: logging must come first to see everything, CORS before auth so preflights pass, auth before protected routes, and the error handler last to catch all errors.']]},
fs:{path:['fd-git','fe-load','fe-js','fe-react','fe-css','be-request','be-middleware','be-auth','be-sql','be-api','be-docker','unit-frontend','unit-backend','ops-cicd','sd-scale','sd-url','sec-web','qa-pyramid','auto-playwright','cap-tutor','dsa-bigo','dsa-array','hr-intro','hr-offer','p:fe','p:be','p:unit','p:cap'],
 q:[['How do you fix a CORS error?','On the server, not the frontend: add CORS middleware that allows the frontend’s origin, methods and headers, and make sure it runs before auth so OPTIONS preflight requests succeed.']]}
}
};

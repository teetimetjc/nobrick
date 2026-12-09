// Filled in after the backend is deployed (see brickbreaker/console). CLIENT_KEY is public by design.
window.NOBRICK_POST = {
  CLIENT_KEY: "sbawtpa3whgqbmlm53",          // sandbox key now; swap for the Production key after approval
  WORKER: "https://nobrick-post.nobrickleftbehind1.workers.dev",                               // e.g. https://nobrick-post.<your-subdomain>.workers.dev
  REDIRECT_URI: "https://teetimetjc.github.io/nobrick/callback.html",
  SCOPES: "user.info.basic,video.publish",
};

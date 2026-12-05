// Firefox has no externally_connectable, so a Kanbonk page cannot message this extension directly. In the Firefox
// build this script runs on the Kanbonk localhost page and carries its requests to the worker and the replies back.
window.addEventListener("message", (event) => {
  if (event.source !== window || event.data?.source !== "kanbonk-trello-request") return;
  const { id, message } = event.data;
  chrome.runtime.sendMessage(message).then(
    (reply) => window.postMessage({ source: "kanbonk-trello-reply", id, reply }, window.location.origin),
    (error) =>
      window.postMessage(
        { source: "kanbonk-trello-reply", id, reply: { ok: false, error: String(error) } },
        window.location.origin,
      ),
  );
});

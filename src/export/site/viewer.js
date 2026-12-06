// The viewer of a board exported as a site (export/htmlSite.ts): it reads the board from the page and shows the lists
// and cards; a card opens over the board, by click or by its address (#card=<id>). It needs no server and no app code.
(() => {
  const data = JSON.parse(document.getElementById("board-data").textContent);
  const text = data.strings;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function labelChip(id) {
    const label = data.labels[id];
    const chip = element("span", "label", label.name);
    chip.style.background = label.color;
    chip.style.color = label.ink;
    return chip;
  }

  function section(title) {
    const node = element("section", "section");
    node.append(element("h3", "", title));
    return node;
  }

  // The board
  document.title = data.title;
  if (data.background) document.body.style.background = data.background;
  if (data.ink) document.body.style.setProperty("--board-ink", data.ink);
  const header = element("header", "header");
  header.append(element("h1", "", data.title));
  const search = element("input", "search");
  search.type = "search";
  search.placeholder = text.search;
  search.setAttribute("aria-label", text.search);
  header.append(search, element("span", "exported", text.exported));
  const board = element("main", "board");
  document.body.append(header, board);

  const tiles = new Map();
  for (const list of data.lists) {
    const column = element("section", "list");
    column.setAttribute("aria-label", list.name);
    if (list.background) column.style.background = list.background;
    column.append(element("h2", "", list.name));
    const items = element("div", "cards");
    for (const id of list.cards) {
      const card = data.cards[id];
      const tile = element("a", card.done ? "tile done" : "tile");
      cardLink(tile, id);
      if (card.cover) {
        tile.style.background = card.cover.background;
        if (card.cover.ink) tile.style.color = card.cover.ink;
        tile.classList.add("covered");
      }
      if (card.labels.length) {
        const row = element("span", "labels");
        for (const label of card.labels) row.append(labelChip(label));
        tile.append(row);
      }
      tile.append(element("span", "name", card.name));
      const badges = [];
      if (card.due) badges.push(`⏰ ${card.due}`);
      const checks = card.checklists.flatMap((checklist) => checklist.items);
      if (checks.length) badges.push(`☑ ${checks.filter((item) => item.checked).length}/${checks.length}`);
      if (card.comments.length) badges.push(`💬 ${card.comments.length}`);
      if (card.attachments.length) badges.push(`📎 ${card.attachments.length}`);
      if (card.description) badges.push("≡");
      if (badges.length) tile.append(element("span", "badges", badges.join("   ")));
      tiles.set(id, {
        tile,
        haystack: `${card.name} ${card.labels.map((label) => data.labels[label].name).join(" ")}`.toLowerCase(),
      });
      items.append(tile);
    }
    column.append(items);
    board.append(column);
  }

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    for (const { tile, haystack } of tiles.values()) tile.hidden = Boolean(query) && !haystack.includes(query);
  });

  // A card
  const overlay = element("div", "overlay");
  overlay.hidden = true;
  const dialog = element("article", "dialog");
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  overlay.append(dialog);
  const lightbox = element("div", "lightbox");
  lightbox.hidden = true;
  const lightboxImage = element("img");
  lightboxImage.alt = "";
  lightbox.append(lightboxImage);
  document.body.append(overlay, lightbox);

  const cardInAddress = () => decodeURIComponent((/^#card=(.+)$/.exec(location.hash) || [])[1] || "");

  // The address follows the open card where the page allows it (not in a sandboxed preview).
  function openCard(id) {
    try {
      history.pushState(null, "", id ? `#card=${encodeURIComponent(id)}` : location.pathname + location.search);
    } catch {
      // The card still opens.
    }
    showCard(id);
  }

  function closeCard() {
    openCard("");
  }

  /** A link that opens a card of the board. */
  function cardLink(node, id) {
    node.href = `#card=${encodeURIComponent(id)}`;
    node.addEventListener("click", (event) => {
      event.preventDefault();
      openCard(id);
    });
  }

  function showCard(id = cardInAddress()) {
    const card = data.cards[id];
    overlay.hidden = !card;
    document.body.classList.toggle("open", Boolean(card));
    if (!card) return;
    dialog.replaceChildren();
    dialog.setAttribute("aria-label", card.name);
    const close = element("button", "close", "×");
    close.type = "button";
    close.setAttribute("aria-label", text.close);
    close.title = text.close;
    close.addEventListener("click", closeCard);
    if (card.cover) {
      const cover = element("div", "cover");
      cover.style.background = card.cover.background;
      dialog.append(cover);
    }
    dialog.append(
      close,
      element("h2", card.done ? "title done" : "title", card.name),
      element("p", "list-name", card.list),
    );

    const facts = element("div", "facts");
    const fact = (title, value) => {
      if (!value || (Array.isArray(value) && !value.length)) return;
      const box = element("div", "fact");
      box.append(element("h4", "", title));
      if (Array.isArray(value)) {
        const row = element("div", "labels");
        row.append(...value);
        box.append(row);
      } else box.append(element("span", "", value));
      facts.append(box);
    };
    fact(text.labels, card.labels.map(labelChip));
    fact(text.members, card.members.join(", "));
    fact(text.startDate, card.start);
    fact(text.dueDate, card.due);
    fact(text.priority, card.priority);
    if (card.done) fact(text.done, "✓");
    if (facts.childElementCount) dialog.append(facts);

    if (card.description) {
      const part = section(text.description);
      const body = element("div", "markdown");
      // Rendered by the app's Markdown renderer with raw HTML skipped, so it holds no script.
      body.innerHTML = card.description;
      part.append(body);
      dialog.append(part);
    }
    for (const checklist of card.checklists) {
      const part = section(checklist.name);
      const done = checklist.items.filter((item) => item.checked).length;
      const bar = element("div", "progress");
      const fill = element("span");
      fill.style.width = `${checklist.items.length ? (done / checklist.items.length) * 100 : 0}%`;
      bar.append(fill);
      part.append(bar);
      const list = element("ul", "checklist");
      for (const item of checklist.items) list.append(element("li", item.checked ? "checked" : "", item.name));
      part.append(list);
      dialog.append(part);
    }
    if (card.links.length) {
      const part = section(text.links);
      for (const group of card.links) {
        part.append(element("h4", "", group.title));
        const list = element("ul", "links");
        for (const other of group.cards) {
          const item = element("li");
          if (other.id) {
            const link = element("a", "", other.name);
            cardLink(link, other.id);
            item.append(link);
          } else item.textContent = other.name;
          list.append(item);
        }
        part.append(list);
      }
      dialog.append(part);
    }
    if (card.attachments.length) {
      const part = section(text.attachments);
      for (const attachment of card.attachments) {
        const row = element("div", "attachment");
        const thumb = element(attachment.image ? "img" : "span", "thumb");
        if (attachment.image) {
          thumb.src = attachment.href;
          thumb.alt = "";
          thumb.loading = "lazy";
        } else thumb.textContent = (attachment.name.split(".").pop() || "").slice(0, 4);
        const info = element("div", "info");
        if (attachment.href) {
          const link = element("a", "", attachment.name);
          link.href = attachment.href;
          if (attachment.image)
            link.addEventListener("click", (event) => {
              event.preventDefault();
              lightboxImage.src = attachment.href;
              lightbox.hidden = false;
            });
          else link.target = "_blank";
          info.append(link);
        } else info.append(element("strong", "", attachment.name));
        info.append(element("span", "note", attachment.href ? attachment.note : text.notIncluded));
        row.append(thumb, info);
        part.append(row);
      }
      dialog.append(part);
    }
    if (card.comments.length) {
      const part = section(text.comments);
      for (const comment of card.comments) {
        const box = element("div", "comment");
        box.append(element("strong", "", comment.author), element("span", "note", ` ${comment.date}`));
        const body = element("div", "markdown");
        body.innerHTML = comment.html;
        box.append(body);
        part.append(box);
      }
      dialog.append(part);
    }
    dialog.scrollTop = 0;
    overlay.scrollTop = 0;
    close.focus();
  }

  overlay.addEventListener("mousedown", (event) => {
    if (event.target === overlay) closeCard();
  });
  lightbox.addEventListener("click", () => {
    lightbox.hidden = true;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!lightbox.hidden) lightbox.hidden = true;
    else if (!overlay.hidden) closeCard();
  });
  window.addEventListener("hashchange", () => showCard());
  window.addEventListener("popstate", () => showCard());
  showCard();
})();

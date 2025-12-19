// 1.Реализовать всплывающие уведомления: уведомление должно вызываться с помощью функции “конструктора” уведомления, которая принимает название, текст и тип уведомления (успех, предупреждение, ошибка).
// 2.Сверстать форму, после отправки которой появляется уведомление о том, что заказ успешно создан, а также появляются 3 кнопки: “Заказ оплачен”, “Заказ отправлен”, “Заказ получен”, при нажатии на которые появляется уведомление с соответствующим сообщением.



const ui = {
  notifications: document.getElementById("notificationsContainer"),
  buttons: document.getElementById("buttons"),
  form: document.querySelector("form"),
  paid: document.getElementById("buttonPaid"),
  sent: document.getElementById("buttonSent"),
  get: document.getElementById("buttonGet"),
};

const createOrder = () => new Promise((resolve) => setTimeout(resolve, 800));

const generateId = () =>
  crypto?.randomUUID?.() ??
  `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const createNotificationObject = ({ title, content, type }) => ({
  id: generateId(),
  title,
  content,
  type,
  icon: "done",
});

const renderNotification = ({ id, title, content, type, icon }) => `
  <div class="notification notification--${type}" data-id="${id}">
    <div class="notification__icon">
      <span class="material-symbols-rounded">${icon}</span>
    </div>

    <div class="notification__data">
      <div class="notification__title">${title}</div>
      <div class="notification__text">${content}</div>
    </div>

    <span class="material-symbols-rounded notification__close">close</span>
  </div>
`;

const hideNotification = (el) => {
  if (!el || el.classList.contains("is-hiding")) return;

  el.classList.remove("is-visible");
  el.classList.add("is-hiding");

  el.addEventListener(
    "transitionend",
    () => {
      el.remove();
    },
    { once: true }
  );
};

const showNotification = (data, timeout = 0) => {
  const notification = createNotificationObject(data);

  ui.notifications.insertAdjacentHTML(
    "afterbegin",
    renderNotification(notification)
  );

  const el = ui.notifications.querySelector(`[data-id="${notification.id}"]`);

  
  requestAnimationFrame(() => el.classList.add("is-visible"));


  if (timeout > 0) {
    setTimeout(() => hideNotification(el), timeout);
  }
};

ui.notifications.addEventListener("click", (e) => {
  const closeBtn = e.target.closest(".notification__close");
  if (!closeBtn) return;

  const item = closeBtn.closest(".notification");
  hideNotification(item);
});

ui.form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await createOrder();

  showNotification(
    {
      title: "Заказ создан",
      content: "Ожидайте дальнейшей информации",
      type: "success",
    },
    5000 
  );

  ui.buttons.classList.remove("buttons--hidden");
});

ui.paid.addEventListener("click", () => {
  showNotification(
    {
      title: "Заказ оплачен",
      content: "Ожидайте отправки",
      type: "warning",
    },
    5000
  );
});

ui.sent.addEventListener("click", () => {
  showNotification(
    {
      title: "Заказ отправлен",
      content: "Ожидайте курьера",
      type: "warning",
    },
    5000
  );
});

ui.get.addEventListener("click", () => {
  showNotification(
    {
      title: "Заказ получен",
      content: "Ждём вас снова!",
      type: "success",
    },
    5000
  );
});

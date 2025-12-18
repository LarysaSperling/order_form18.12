const ui = {
  notifications: document.getElementById("notificationsContainer"),
  buttons: document.getElementById("buttons"),
  form: document.querySelector("form"),
  paid: document.getElementById("buttonPaid"),
  sent: document.getElementById("buttonSent"),
  get: document.getElementById("buttonGet"),
};

const createOrder = () =>
  new Promise((resolve) => setTimeout(resolve, 800));


const generateId = () =>
  (crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`);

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


const showNotification = (data) => {
  const notification = createNotificationObject(data);
  ui.notifications.insertAdjacentHTML("afterbegin", renderNotification(notification));

};

ui.notifications.addEventListener("click", (e) => {
  const closeBtn = e.target.closest(".notification__close");
  if (!closeBtn) return;
  closeBtn.closest(".notification")?.remove();
});

ui.form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await createOrder();

  showNotification({
    title: "Заказ создан",
    content: "Ожидайте дальнейшей информации",
    type: "success",
  });

  ui.buttons.classList.remove("buttons--hidden");
});

ui.paid.addEventListener("click", () => {
  showNotification({
    title: "Заказ оплачен",
    content: "Ожидайте отправки",
    type: "warning",
  });
});

ui.sent.addEventListener("click", () => {
  showNotification({
    title: "Заказ отправлен",
    content: "Ожидайте курьера",
    type: "warning",
  });
});

ui.get.addEventListener("click", () => {
  showNotification({
    title: "Заказ получен",
    content: "Ждём вас снова!",
    type: "success",
  });
});

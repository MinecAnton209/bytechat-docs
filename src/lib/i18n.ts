import { defineI18n } from "fumadocs-core/i18n";
import { uiTranslations } from "fumadocs-ui/i18n";

export const i18n = defineI18n({
  defaultLanguage: "en",
  languages: ["en", "ru"],
  hideLocale: "default-locale",
});

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    ru: {
      displayName: "Русский",
      "Search(search trigger)": "Поиск",
      "Search(search dialog)": "Поиск",
      "Open Search(search trigger)(aria-label)": "Открыть поиск",
      "Close Search(search dialog)(aria-label)": "Закрыть поиск",
      "No results found(search dialog)": "Ничего не найдено",
      "Search failed(search dialog)": "Поиск не сработал",
      "On this page(table of contents)": "На этой странице",
      "Table of Contents(inline table of contents)": "Содержание",
      "No Headings(table of contents)": "Нет заголовков",
      "Previous Page(pagination)": "Предыдущая страница",
      "Next Page(pagination)": "Следующая страница",
      "Edit on GitHub(edit page)": "Редактировать на GitHub",
      "Last updated on(page footer)": "Обновлено",
      "Copy Markdown(page actions)": "Скопировать Markdown",
      "Copied Markdown(page actions)": "Markdown скопирован",
      "Open(page actions)": "Открыть",
      "Open in GitHub(page actions)": "Открыть на GitHub",
      "Dark(theme switcher)(aria-label)": "Тёмная тема",
      "Light(theme switcher)(aria-label)": "Светлая тема",
      "System(theme switcher)(aria-label)": "Системная тема",
      "Theme(site menu)": "Тема",
      "Language(language switcher)": "Язык",
      "Choose a language(language switcher)": "Выберите язык",
      "Open Sidebar(aria-label)": "Открыть боковую панель",
      "Close Sidebar(aria-label)": "Закрыть боковую панель",
      "Show Sidebar(sidebar)": "Показать боковую панель",
      "Hide Sidebar(sidebar)": "Скрыть боковую панель",
      "Collapse Sidebar(sidebar)(aria-label)": "Свернуть боковую панель",
      "Open Sidebar(sidebar)(aria-label)": "Открыть боковую панель",
      "Close Sidebar(sidebar)(aria-label)": "Закрыть боковую панель",
      "Skip to Content(skip link)": "Перейти к содержимому",
      "Back to Home(404 not found page)": "На главную",
      "Page Not Found(404 not found page)": "Страница не найдена",
      "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)":
        "Страница могла быть удалена, переименована или временно недоступна.",
      "Layout Tab(layout tab trigger)": "Вкладка",
    },
  });

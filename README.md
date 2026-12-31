[![Heroes3D · Classic HD — Кронверк под северным сиянием](docs/assets/cover.jpg)](https://jinknotfound.github.io/Heroes3D-Classic-HD/)

<div align="center">
  <h1>Heroes3D · Classic HD</h1>
  <p>Графический мод для Heroes of Might and Magic III с Horn of the Abyss и HD Mod</p>
  <p><strong><a href="https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases/download/v0.1.35.5/Heroes3D-Classic-HD-0.1.35.5.zip">Скачать мод для Windows · 2,53 МиБ</a></strong> &nbsp; · &nbsp; <a href="https://jinknotfound.github.io/Heroes3D-Classic-HD/">Сайт и галерея</a> &nbsp; · &nbsp; <a href="https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases/tag/v0.1.35.5">Версия 0.1.35.5</a></p>
</div>

## Что меняется в игре

| [Карта приключений](https://jinknotfound.github.io/Heroes3D-Classic-HD/#maps) | [Панорамы городов](https://jinknotfound.github.io/Heroes3D-Classic-HD/#towns) | [Подсветка в бою](https://jinknotfound.github.io/Heroes3D-Classic-HD/#battles) |
|:--|:--|:--|
| [![Лес и снежные перевалы](docs/assets/adventure.webp)](docs/assets/adventure.webp) | [![Панорама Сопряжения](docs/assets/conflux.webp)](docs/assets/conflux.webp) | [![Ход противника](docs/assets/enemy.webp)](docs/assets/enemy.webp) |
| Рельеф, тени и плавная подстройка разрешения сцены. | Все 12 городов можно рассмотреть в галерее. | Зажмите **Shift** или **Ctrl** и наведите курсор на отряд, чтобы увидеть его ход. |

На [сайте](https://jinknotfound.github.io/Heroes3D-Classic-HD/#gallery) можно переключить подсветку между отрядами и рассмотреть снимки в полном размере.

## Как установить

Потребуется собственная **Heroes III** с [Horn of the Abyss](https://h3hota.com/) и HD Mod. Для 3D нужен драйвер с OpenGL 4.6. Сборка проверена под Windows 11 с HotA 1.8.1 и HD Mod 5.8 R54.

1. Запустите HotA через `HD_Launcher.exe` хотя бы один раз. При необходимости создайте `h3hota HD.exe` кнопкой «Создать HD exe».
2. Закройте игру и лаунчер. Скачайте и распакуйте [Heroes3D-Classic-HD-0.1.35.5.zip](https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases/download/v0.1.35.5/Heroes3D-Classic-HD-0.1.35.5.zip).
3. Откройте `Heroes3D-Setup.exe`, выберите «Установить Classic HD» и укажите `h3hota HD.exe` в папке игры.
4. Подтвердите папку. Запустите `h3hota HD.exe` и откройте настройки мода сочетанием **Ctrl + O**.

Установщик включает «32-bit DirectDraw» и сохраняет разрешение HD Mod. Прежние файлы остаются в `_Heroes3D_Backup_01355`. Для отката используйте тот же установщик и кнопку «Вернуть прежнюю версию». Установщик без цифровой подписи. Для ручной установки в ZIP есть папка `Manual` и инструкция `README-RU.txt`.

> **Скачивайте архив с номером версии из [Releases](https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases/tag/v0.1.35.5).** Кнопка GitHub «Code → Download ZIP» сохраняет файлы сайта. В дистрибутив мода сама игра, музыка, карты и сохранения не входят.

<details>
<summary>Как сверить SHA-256 архива</summary>

Запустите PowerShell в папке загрузки и выполните команду

```powershell
Get-FileHash -Algorithm SHA256 .\Heroes3D-Classic-HD-0.1.35.5.zip
```

Ожидаемая сумма совпадает со значением в [файле SHA-256](https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases/download/v0.1.35.5/Heroes3D-Classic-HD-0.1.35.5.zip.sha256).

```text
1c56121e1225a7f78abf31f6ef5cf23e347c3af8324d4591a07403883950bc5e
```

</details>

## Управление

| Клавиши | Действие |
|:--|:--|
| **Ctrl + O** | Настройки графики, название видеокарты и разрешение 3D-сцены |
| **Shift** или **Ctrl** + наведение | Красная зона для противника, синяя для союзника. Бирюзовая зона показывает ход активного отряда |
| **Ctrl + Shift + O** | Переключение между объёмной и обычной графикой |
| **F4** | Оконный и полноэкранный режимы |
| **F11** | Снимок экрана игры |

Подсветка других отрядов даёт оценку перемещения за один ход. Скрытые ловушки и дальность стрельбы в неё не входят.

[Частые вопросы](https://jinknotfound.github.io/Heroes3D-Classic-HD/#faq) · [Сообщить об ошибке](https://github.com/JinkNotFound/Heroes3D-Classic-HD/issues) · [Все выпуски](https://github.com/JinkNotFound/Heroes3D-Classic-HD/releases)

---

Неофициальная сборка на основе [Heroes3D от flamacore](https://github.com/flamacore/heroes3-hd2d). Условия лицензирования мода и его компонентов находятся в папке `Licenses` внутри архива. Heroes of Might and Magic III принадлежит Ubisoft Entertainment. Horn of the Abyss разработан HotA Crew, HD Mod — Александром Бариновым. Скриншоты показывают работу модификации в игре.

Шрифты сайта [Cinzel](docs/fonts/cinzel-LICENSE.txt), [Literata](docs/fonts/literata-LICENSE.txt) и [Manrope](docs/fonts/manrope-LICENSE.txt) используются по SIL Open Font License.

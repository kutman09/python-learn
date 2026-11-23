# -*- coding: utf-8 -*-
import json
import os

lesson8_data = {
  "id": "lesson-8",
  "slug": "lesson-8-drf",
  "title": {
    "ru": "Занятие 8: Django REST Framework — старт проекта",
    "ky": "8-сабак: Django REST Framework — долбоорду баштоо"
  },
  "description": {
    "ru": "Пошаговый гайд: виртуальное окружение, установка пакетов, запуск проекта mysite, приложение lalafo_app, .env, .gitignore, настройки, модели и первый runserver.",
    "ky": "Кадам-кадам боюнча колдонмо: виртуалдык чөйрө, пакеттерди орнотуу, mysite долбоору, lalafo_app тиркемеси, .env, .gitignore, жөндөөлөр, моделдер жана биринчи runserver."
  },
  "summary": [
    {
      "ru": "Виртуальное окружение (venv) изолирует библиотеки проекта, защищая систему от конфликтов версий.",
      "ky": "Виртуалдык чөйрө (venv) долбоордун китепканаларын өзүнчө бөлөт жана системадагы версиялардын кагылышуусун алдын алат."
    },
    {
      "ru": "Секретный ключ SECRET_KEY всегда прячется в .env файл, а сам .env обязательно добавляется в .gitignore.",
      "ky": "SECRET_KEY жашыруун ачкычы ар дайым .env файлында сакталат, ал эми .env сөзсүз .gitignore ичине жазылат."
    },
    {
      "ru": "Каждое созданное приложение (lalafo_app) и библиотека (rest_framework, phonenumber_field) обязательно прописываются в INSTALLED_APPS в settings.py.",
      "ky": "Түзүлгөн ар бир тиркеме (lalafo_app) жана китепкана (rest_framework, phonenumber_field) settings.py файлындагы INSTALLED_APPS тизмесине кошулат."
    },
    {
      "ru": "Для картинок в settings.py настраиваются MEDIA_URL и MEDIA_ROOT, а в urls.py добавляется раздача static(settings.MEDIA_URL, ...).",
      "ky": "Сүрөттөр үчүн settings.py файлында MEDIA_URL жана MEDIA_ROOT жөндөлөт, ал эми urls.py ичинде static(settings.MEDIA_URL, ...) кошулат."
    },
    {
      "ru": "Модели (models.py) описывают таблицы базы данных. Связь ForeignKey соединяет зависимую таблицу с главной (например, товар с категорией).",
      "ky": "Моделдер (models.py) берилиштер базасындагы таблицаларды аныктайт. ForeignKey байланышы туунду таблицаны башкы таблицага байлайт (мисалы, товарды категорияга)."
    },
    {
      "ru": "Команды makemigrations и migrate создают таблицы в базе данных sqlite3, а runserver запускает локальный сервер для проверки сайта и админки.",
      "ky": "makemigrations жана migrate буйруктары sqlite3 базасында таблицаларды түзөт, ал эми runserver сайтты жана админканы көрүү үчүн серверди иштетет."
    }
  ]
}

topics = [
  # Step 1: Virtual Environment and Pip Install
  {
    "id": "drf_step1_venv",
    "title": {
      "ru": "Шаг 1: Виртуальное окружение и установка библиотек",
      "ky": "1-кадам: Виртуалдык чөйрө жана китепканаларды орнотуу"
    },
    "theory": {
      "content": {
        "ru": """
        <p>Каждый веб-проект в Python должен жить в собственном <strong>виртуальном окружении (venv)</strong>. Это изолированная папка, куда устанавливаются библиотеки только для этого проекта, не засоряя весь ваш компьютер.</p>

        <h3>1. Открываем терминал и создаём venv</h3>
        <p>Откройте терминал в папке, где будет ваш проект, и введите:</p>
        <pre><code>python -m venv venv</code></pre>

        <h3>2. Активируем виртуальное окружение</h3>
        <ul>
          <li><strong>Windows (PowerShell / CMD):</strong>
            <pre><code>.\\venv\\Scripts\\activate</code></pre>
            <em>Если в начале строки появилось <code>(venv)</code> — окружение успешно активировано!</em>
          </li>
          <li><strong>Mac / Linux:</strong>
            <pre><code>source venv/bin/activate</code></pre>
          </li>
        </ul>

        <h3>3. Скачиваем нужные библиотеки</h3>
        <p>Устанавливаем всё необходимое одной командой:</p>
        <pre><code>pip install django djangorestframework pillow python-dotenv "django-phonenumber-field[phonenumberslite]"</code></pre>

        <p><strong>Зачем нужна каждая библиотека (простыми словами):</strong></p>
        <ul>
          <li><code>django</code> — фундамент и движок нашего сайта и базы данных.</li>
          <li><code>djangorestframework</code> (DRF) — инструмент для быстрой отдачи данных по API в формате JSON для мобилок и фронтенда.</li>
          <li><code>pillow</code> — библиотека для работы с картинками (без неё поле <code>ImageField</code> не будет работать).</li>
          <li><code>python-dotenv</code> — считывает секретные пароли и ключи из специального файла <code>.env</code>.</li>
          <li><code>django-phonenumber-field</code> — готовое поле для проверки и сохранения номеров телефонов.</li>
        </ul>
        """,
        "ky": """
        <p>Python'догу ар бир веб-долбоор өзүнүн жеке <strong>виртуалдык чөйрөсүндө (venv)</strong> иштеши керек. Бул компьютерди толтурбастан, дал ушул долбоорго гана керектүү китепканаларды өзүнчө сактоочу папка.</p>

        <h3>1. Терминалды ачып, venv түзөбүз</h3>
        <p>Долбоор жайгаша турган папкада терминалды ачып, төмөнкү буйрукту жазыңыз:</p>
        <pre><code>python -m venv venv</code></pre>

        <h3>2. Виртуалдык чөйрөнү иштетебиз (активация)</h3>
        <ul>
          <li><strong>Windows (PowerShell / CMD):</strong>
            <pre><code>.\\venv\\Scripts\\activate</code></pre>
            <em>Саптын башында <code>(venv)</code> пайда болсо — баары туура иштеди!</em>
          </li>
          <li><strong>Mac / Linux:</strong>
            <pre><code>source venv/bin/activate</code></pre>
          </li>
        </ul>

        <h3>3. Керектүү китепканаларды орнотобуз</h3>
        <p>Бир эле буйрук менен баарын жүктөп алабыз:</p>
        <pre><code>pip install django djangorestframework pillow python-dotenv "django-phonenumber-field[phonenumberslite]"</code></pre>

        <p><strong>Ар бир китепкана эмне үчүн керек (жөнөкөй тил менен):</strong></p>
        <ul>
          <li><code>django</code> — сайтыбыздын жана маалыматтар базасынын негизги кыймылдаткычы.</li>
          <li><code>djangorestframework</code> (DRF) — маалыматтарды фронтенд жана мобилдик колдонмолор үчүн JSON форматында (API) берүүчү курал.</li>
          <li><code>pillow</code> — товарлардын сүрөттөрү менен иштөө үчүн (бул жок болсо <code>ImageField</code> иштебейт).</li>
          <li><code>python-dotenv</code> — купуя ачкычтарды <code>.env</code> файлынан окуу үчүн.</li>
          <li><code>django-phonenumber-field</code> — телефон номерлерин туура сактоо жана текшерүү үчүн талаа.</li>
        </ul>
        """
      },
      "analogy": {
        "title": {
          "ru": "Чемодан с инструментами мастера",
          "ky": "Устанын шаймандар кутусу"
        },
        "content": {
          "ru": "Виртуальное окружение venv — это отдельный чемоданчик под конкретную работу. В одном чемодане у вас лежит набор для сайта объявлений (Django + Pillow), в другом — для бота Telegram. Инструменты из разных проектов не перемешиваются и не мешают друг другу.",
          "ky": "Виртуалдык чөйрө venv — бул ар бир жумуш үчүн өзүнчө куралдар кутусу. Бир кутуга жарнама сайтынын шаймандарын (Django + Pillow) салсаңыз, башкасына Telegram боттун шаймандарын саласыз. Алар бири-бирине эч тоскоол болбойт."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 2: startproject and startapp
  {
    "id": "drf_step2_project_app",
    "title": {
      "ru": "Шаг 2: Создание проекта mysite и приложения lalafo_app",
      "ky": "2-кадам: mysite долбоорун жана lalafo_app тиркемесин түзүү"
    },
    "theory": {
      "content": {
        "ru": """
        <p>В Django есть чёткое разделение между <strong>проектом</strong> и <strong>приложением</strong>:</p>
        <ul>
          <li><strong>Проект (Project)</strong> — это весь ваш веб-сайт (папка с общими настройками <code>settings.py</code> и главным маршрутизатором <code>urls.py</code>).</li>
          <li><strong>Приложение (App)</strong> — это отдельный модуль сайта со своей логикой (например, <code>lalafo_app</code> отвечает за товары, категории и объявления).</li>
        </ul>

        <h3>1. Создаем проект mysite</h3>
        <p>В терминале с активированным <code>(venv)</code> выполняем:</p>
        <pre><code>django-admin startproject mysite</code></pre>
        <p>Появится папка <code>mysite</code>, внутри которой лежит файл управления <code>manage.py</code> и папка настроек.</p>

        <h3>2. Заходим внутрь папки проекта</h3>
        <pre><code>cd mysite</code></pre>

        <h3>3. Создаем приложение lalafo_app</h3>
        <pre><code>python manage.py startapp lalafo_app</code></pre>
        <p>Теперь внутри проекта появилась папка <code>lalafo_app</code> с файлами <code>models.py</code>, <code>views.py</code>, <code>admin.py</code>.</p>
        """,
        "ky": """
        <p>Django'до <strong>долбоор (project)</strong> менен <strong>тиркеменин (app)</strong> ортосунда так айырма бар:</p>
        <ul>
          <li><strong>Долбоор (Project)</strong> — бул сиздин бүтүндөй веб-сайтыңыз (жалпы <code>settings.py</code> жөндөөлөрү жана башкы <code>urls.py</code> бар папка).</li>
          <li><strong>Тиркеме (App)</strong> — бул сайттын белгилүү бир бөлүгү (мисалы, <code>lalafo_app</code> товарлар, категориялар жана жарнамалар үчүн жооп берет).</li>
        </ul>

        <h3>1. mysite долбоорун түзөбүз</h3>
        <p>Активацияланган <code>(venv)</code> терминалында төмөнкү буйрукту иштетиңиз:</p>
        <pre><code>django-admin startproject mysite</code></pre>
        <p>Ичинде <code>manage.py</code> файлы бар <code>mysite</code> папкасы пайда болот.</p>

        <h3>2. Долбоор папкасынын ичине киребиз</h3>
        <pre><code>cd mysite</code></pre>

        <h3>3. lalafo_app тиркемесин түзөбүз</h3>
        <pre><code>python manage.py startapp lalafo_app</code></pre>
        <p>Эми долбоордун ичинде <code>models.py</code>, <code>views.py</code>, <code>admin.py</code> файлдары бар <code>lalafo_app</code> папкасы түзүлдү.</p>
        """
      },
      "analogy": {
        "title": {
          "ru": "Торговый центр и его магазины",
          "ky": "Соода борбору жана андагы дүкөндөр"
        },
        "content": {
          "ru": "Проект mysite — это всё здание торгового центра (охрана, электричество, парковка). А приложения (apps) — это отдельные бутики внутри: один продаёт одежду (lalafo_app), другой — фудкорт, третий — касса оплаты. В одном ТЦ может быть много независимых бутиков.",
          "ky": "mysite долбоору — бул соода борборунун бүт имараты (коопсуздук, жарык, эрежелер). Ал эми тиркемелер (apps) — анын ичиндеги дүкөндөр: бири кийим сатат (lalafo_app), экинчиси кафе, үчүнчүсү банк. Бир имаратта бир нече өз алдынча бөлүмдөр жайгашат."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 3: .env and .gitignore
  {
    "id": "drf_step3_env_gitignore",
    "title": {
      "ru": "Шаг 3: Защита секретов — файлы .env и .gitignore",
      "ky": "3-кадам: Купуялыкты коргоо — .env жана .gitignore файлдары"
    },
    "theory": {
      "content": {
        "ru": """
        <p>В Django есть <code>SECRET_KEY</code> — секретный ключ шифрования сессий и паролей. Если выложить этот ключ на GitHub, злоумышленники смогут подделать куки и войти под админом. Поэтому секреты никогда не хранят в коде — их прячут в <code>.env</code>!</p>

        <h3>1. Создаём файл .env</h3>
        <p>В корне проекта (в папке <code>mysite</code> рядом с <code>manage.py</code>) создайте текстовый файл с именем <code>.env</code> (без расширения txt):</p>
        <pre><code># mysite/.env
SECRET_KEY=django-insecure-скопируйте_ваш_ключ_из_settings_py
DEBUG=True</code></pre>

        <h3>2. Создаём файл .gitignore</h3>
        <p>Рядом создайте файл <code>.gitignore</code>, чтобы Git знал, какие файлы ни в коем случае нельзя отправлять на GitHub:</p>
        <pre><code># mysite/.gitignore
venv/
.env
*.sqlite3
__pycache__/
media/
staticfiles/</code></pre>

        <h3>3. Подключаем чтение .env в settings.py</h3>
        <p>Откройте файл <code>mysite/settings.py</code> и в самом верху напишите:</p>
        <pre><code>import os
from pathlib import Path
from dotenv import load_dotenv

# Загружаем переменные из файла .env
load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

# Читаем секретный ключ из .env
SECRET_KEY = os.getenv('SECRET_KEY')
DEBUG = os.getenv('DEBUG', 'True') == 'True'
ALLOWED_HOSTS = ['*']</code></pre>
        """,
        "ky": """
        <p>Django'до сырсөздөрдү жана сессияларды шифрлөөчү <code>SECRET_KEY</code> жашыруун ачкычы бар. Эгер бул ачкыч GitHub'ка чыгып кетсе, хакерлер сайтка админ болуп кирип кетиши мүмкүн. Ошондуктан сырлар коддун ичинде эмес, <code>.env</code> файлында сакталат!</p>

        <h3>1. .env файлын түзөбүз</h3>
        <p>Долбоордун ичинде (<code>manage.py</code> файлы турган жерде) <code>.env</code> деген тексттик файл түзөбүз:</p>
        <pre><code># mysite/.env
SECRET_KEY=django-insecure-settings_py_ичиндеги_ачкычты_көчүрүп_коюңуз
DEBUG=True</code></pre>

        <h3>2. .gitignore файлын түзөбүз</h3>
        <p>Ошол эле жерге <code>.gitignore</code> файлын түзүп, GitHub'ка жүктөлбөй турган файлдардын тизмесин жазабыз:</p>
        <pre><code># mysite/.gitignore
venv/
.env
*.sqlite3
__pycache__/
media/
staticfiles/</code></pre>

        <h3>3. settings.py файлында .env'ди туташтырабыз</h3>
        <p><code>mysite/settings.py</code> файлын ачып, эң башына жазабыз:</p>
        <pre><code>import os
from pathlib import Path
from dotenv import load_dotenv

# .env файлындагы маалыматтарды жүктөйбүз
load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

# Жашыруун ачкычты .env ичинен окуйбуз
SECRET_KEY = os.getenv('SECRET_KEY')
DEBUG = os.getenv('DEBUG', 'True') == 'True'
ALLOWED_HOSTS = ['*']</code></pre>
        """
      },
      "analogy": {
        "title": {
          "ru": "Ключ от квартиры и записка с пин-кодом",
          "ky": "Үйдүн ачкычы жана пин-код жазылган кагаз"
        },
        "content": {
          "ru": "Вы можете показать друзьям чертёж вашей квартиры (код проекта на GitHub). Но ключ от входной двери (SECRET_KEY) вы прячете в карман (.env). А .gitignore — это карманный охранник, который следит, чтобы ключ случайно не выпал на всеобщее обозрение.",
          "ky": "Сиз досторуңузга үйүңүздүн чиймесин көрсөтсөңүз болот (GitHub'тагы код). Бирок үйдүн ачкычын (SECRET_KEY) чөнтөккө катып жүрөсүз (.env). Ал эми .gitignore — ошол ачкычтын кокустан сыртка түшүп калбашын көзөмөлдөгөн күзөтчү."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 4: Basic Settings.py
  {
    "id": "drf_step4_settings",
    "title": {
      "ru": "Шаг 4: Базовые настройки settings.py",
      "ky": "4-кадам: settings.py негизги жөндөөлөрү"
    },
    "theory": {
      "content": {
        "ru": """
        <p>Теперь настроим файл <code>mysite/settings.py</code>. Здесь настраиваются все подключенные приложения, язык, время и папки для загрузки картинок.</p>

        <h3>1. Регистрируем приложения в INSTALLED_APPS</h3>
        <p>Найдите список <code>INSTALLED_APPS</code> и добавьте в него <code>rest_framework</code>, <code>phonenumber_field</code> и наше приложение <code>lalafo_app</code>:</p>
        <pre><code>INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Установленные сторонние библиотеки:
    'rest_framework',
    'phonenumber_field',

    # Наше приложение объявлений:
    'lalafo_app',
]</code></pre>

        <h3>2. Настраиваем язык и часовой пояс (Бишкек)</h3>
        <p>Найдите внизу настройки локализации и укажите время Бишкека:</p>
        <pre><code>LANGUAGE_CODE = 'ru'        # или 'en-us'
TIME_ZONE = 'Asia/Bishkek'  # Время Кыргызстана
USE_I18N = True
USE_TZ = True</code></pre>

        <h3>3. Настраиваем папки для картинок и статики</h3>
        <p>В самый конец файла <code>settings.py</code> добавьте пути для медиа-файлов (фотографий товаров, которые будут загружать пользователи):</p>
        <pre><code>STATIC_URL = 'static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# Указываем Django нашу кастомную модель пользователя (создадим в шаге 6):
AUTH_USER_MODEL = 'lalafo_app.UserProfile'</code></pre>
        """,
        "ky": """
        <p>Эми <code>mysite/settings.py</code> файлын жөндөйбүз. Бул жерде тиркемелер, тил, убакыт жана сүрөттөр жүктөлүүчү папкалар көрсөтүлөт.</p>

        <h3>1. INSTALLED_APPS тизмесине тиркемелерди кошобуз</h3>
        <p><code>INSTALLED_APPS</code> тизмесин таап, ага <code>rest_framework</code>, <code>phonenumber_field</code> жана өзүбүздүн <code>lalafo_app</code> тиркемесин жазабыз:</p>
        <pre><code>INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Орнотулган тышкы китепканалар:
    'rest_framework',
    'phonenumber_field',

    # Биздин тиркеме:
    'lalafo_app',
]</code></pre>

        <h3>2. Тилди жана Бишкек убактысын орнотобуз</h3>
        <p>Файлдын ылдый жагынан локализация жөндөөлөрүн таап, Бишкек саатын коёбуз:</p>
        <pre><code>LANGUAGE_CODE = 'ru'        # же 'en-us'
TIME_ZONE = 'Asia/Bishkek'  # Кыргызстандын убактысы
USE_I18N = True
USE_TZ = True</code></pre>

        <h3>3. Сүрөттөр үчүн media папкасын жөндөйбүз</h3>
        <p><code>settings.py</code> файлынын эң аягына колдонуучулар жүктөгөн сүрөттөр сактала турган жолдорду жазабыз:</p>
        <pre><code>STATIC_URL = 'static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# Django биздин өзүбүз түзгөн колдонуучу моделин колдонушу үчүн:
AUTH_USER_MODEL = 'lalafo_app.UserProfile'</code></pre>
        """
      },
      "analogy": {
        "title": {
          "ru": "Паспортная карточка настроек",
          "ky": "Жөндөөлөрдүн паспорту"
        },
        "content": {
          "ru": "settings.py — это главный пульт управления проектом. Всё, что вы не вписали в INSTALLED_APPS, для Django просто не существует! Как только вы добавили туда lalafo_app, Django начинает видеть его таблицы и запускать его код.",
          "ky": "settings.py — бул долбоордун башкы башкаруу пульту. INSTALLED_APPS ичине жазылбаган нерсени Django такыр тааныбайт! lalafo_app жазылган заматта гана Django анын таблицаларын көрүп, кодун иштете баштайт."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 5: URLs and Media Serving
  {
    "id": "drf_step5_urls",
    "title": {
      "ru": "Шаг 5: Настройка главного urls.py для картинок",
      "ky": "5-кадам: Сүрөттөр үчүн башкы urls.py файлын жөндөө"
    },
    "theory": {
      "content": {
        "ru": """
        <p>По умолчанию Django в режиме разработки не умеет отдавать картинки по ссылке <code>/media/...</code>. Чтобы загруженные аватарки и фото товаров открывались в браузере, нужно добавить одну специальную строчку в главный <code>urls.py</code>.</p>

        <h3>Редактируем файл mysite/urls.py</h3>
        <p>Откройте <code>mysite/urls.py</code> и приведите его к следующему виду:</p>
        <pre><code>from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)</code></pre>

        <p><strong>Что делает <code>+ static(...)</code>:</strong><br/>
        Эта строчка говорит Django: <em>«Когда браузер запрашивает ссылку /media/..., возьми файл из реальной папки media на диске и покажи его на экране»</em>.</p>
        """,
        "ky": """
        <p>Демейки боюнча Django иштеп чыгуу учурунда <code>/media/...</code> дарегиндеги сүрөттөрдү браузерге ачып бере албайт. Жүктөлгөн сүрөттөр браузерде көрүнүшү үчүн башкы <code>urls.py</code> файлына атайын сапты кошуу керек.</p>

        <h3>mysite/urls.py файлын оңдойбуз</h3>
        <p><code>mysite/urls.py</code> файлын ачып, төмөнкүдөй кылып жазабыз:</p>
        <pre><code>from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)</code></pre>

        <p><strong><code>+ static(...)</code> эмне кылат:</strong><br/>
        Бул сап Django'го: <em>«Браузер /media/... дарегинен сүрөт сураганда, аны дисктеги media папкасынан алып экранга чыгар»</em> деп буйрук берет.</p>
        """
      },
      "analogy": {
        "title": {
          "ru": "Адресная табличка на складе",
          "ky": "Кампанын дарек тактасы"
        },
        "content": {
          "ru": "Без строчки + static(...) картинка будет лежать у вас на диске, но курьер (браузер) не сможет её найти и покажет ошибку 404. Вызов static() вешает табличку: «Фотографии товаров забирать по этому адресу».",
          "ky": "+ static(...) сабы жок болсо сүрөт дискте сакталып тура берет, бирок браузер аны таба албай 404 катасын берет. static() буйругу кампанын дарегин так көрсөтүп койгон көрсөткүч сыяктуу."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 6: Models.py
  {
    "id": "drf_step6_models",
    "title": {
      "ru": "Шаг 6: Создание моделей данных в lalafo_app/models.py",
      "ky": "6-кадам: lalafo_app/models.py ичинде моделдерди түзүү"
    },
    "theory": {
      "content": {
        "ru": """
        <p>В Django <strong>модель (Model)</strong> — это описание таблицы в базе данных на чистом Python без необходимости писать сложный SQL код. Мы создадим базовые сущности для сайта объявлений: пользователя, категории, подкатегории и товары.</p>

        <h3>Открываем lalafo_app/models.py и пишем код:</h3>
        <pre><code>from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator
from phonenumber_field.modelfields import PhoneNumberField

# 1. Кастомный пользователь с номером телефона и статусом
class UserProfile(AbstractUser):
    age = models.PositiveIntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(10), MaxValueValidator(70)]
    )
    phone_number = PhoneNumberField(null=True, blank=True)
    avatar = models.ImageField(upload_to='user_images/', null=True, blank=True)
    
    StatusChoices = (
        ('client', 'client'),
        ('owner', 'owner'),
    )
    status = models.CharField(choices=StatusChoices, max_length=16, default='client')
    registered_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'{self.username}, {self.status}'


# 2. Категория товаров (например: «Электроника», «Транспорт»)
class Category(models.Model):
    category_name = models.CharField(max_length=30)
    category_image = models.ImageField(upload_to='category_images/')

    def __str__(self):
        return self.category_name


# 3. Подкатегория (например: «Смартфоны», «Легковые авто»)
class SubCategory(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    sub_name = models.CharField(max_length=30)

    def __str__(self):
        return f'{self.category.category_name} -> {self.sub_name}'


# 4. Товар / Объявление (Product)
class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    product_name = models.CharField(max_length=64)
    product_image = models.ImageField(upload_to='product_images/')
    price = models.PositiveIntegerField()
    description = models.TextField(null=True, blank=True)
    created_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'{self.product_name} - {self.price} сом'</code></pre>

        <p><strong>Разбор важных деталей:</strong></p>
        <ul>
          <li><code>AbstractUser</code> — берёт стандартного пользователя Django (логин, пароль, email) и позволяет добавить свои поля (телефон, возраст, статус).</li>
          <li><code>ForeignKey(..., on_delete=models.CASCADE)</code> — связь. Товар привязан к категории. Если удалить категорию, связанные товары удалятся автоматически (каскадно).</li>
          <li><code>upload_to='...'</code> — папка внутри <code>media/</code>, куда будут складываться загруженные файлы.</li>
          <li><code>auto_now_add=True</code> — дата создания объявления подставляется сама в момент публикации.</li>
          <li><code>__str__</code> — метод, благодаря которому в админке отображается понятное название вместо бессмысленного <code>Product object (1)</code>.</li>
        </ul>
        """,
        "ky": """
        <p>Django'до <strong>модель (Model)</strong> — татаал SQL жазбастан, таза Python тилинде маалыматтар базасынын таблицасын сүрөттөө. Биз жарнама сайтынын негизги бөлүктөрүн түзөбүз: колдонуучу, категория, подкатегория жана товарлар.</p>

        <h3>lalafo_app/models.py файлын ачып, кодду жазабыз:</h3>
        <pre><code>from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator
from phonenumber_field.modelfields import PhoneNumberField

# 1. Телефон номери жана статусу бар колдонуучу
class UserProfile(AbstractUser):
    age = models.PositiveIntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(10), MaxValueValidator(70)]
    )
    phone_number = PhoneNumberField(null=True, blank=True)
    avatar = models.ImageField(upload_to='user_images/', null=True, blank=True)
    
    StatusChoices = (
        ('client', 'client'),
        ('owner', 'owner'),
    )
    status = models.CharField(choices=StatusChoices, max_length=16, default='client')
    registered_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'{self.username}, {self.status}'


# 2. Категория (мисалы: «Электроника», «Авто»)
class Category(models.Model):
    category_name = models.CharField(max_length=30)
    category_image = models.ImageField(upload_to='category_images/')

    def __str__(self):
        return self.category_name


# 3. Подкатегория (мисалы: «Смартфондор», «Жеңил машиналар»)
class SubCategory(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    sub_name = models.CharField(max_length=30)

    def __str__(self):
        return f'{self.category.category_name} -> {self.sub_name}'


# 4. Товар / Жарнама (Product)
class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    product_name = models.CharField(max_length=64)
    product_image = models.ImageField(upload_to='product_images/')
    price = models.PositiveIntegerField()
    description = models.TextField(null=True, blank=True)
    created_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'{self.product_name} - {self.price} сом'</code></pre>

        <p><strong>Маанилүү жерлерди түшүндүрүү:</strong></p>
        <ul>
          <li><code>AbstractUser</code> — Django'нун даяр колдонуучусуна (логин, сырсөз) өзүбүздүн жаңы талааларды (телефон, жаш, статус) кошууга мүмкүндүк берет.</li>
          <li><code>ForeignKey(..., on_delete=models.CASCADE)</code> — байланыш. Товар категорияга байланган. Категория өчүрүлсө, ага тиешелүү товарлар да өчөт.</li>
          <li><code>upload_to='...'</code> — сүрөттөр <code>media/</code> ичиндеги кайсы папкага жүктөлөрүн аныктайт.</li>
          <li><code>auto_now_add=True</code> — жарнама чыккан күндү автоматтык түрдө жазат.</li>
          <li><code>__str__</code> — админкада түшүнүксүз <code>Product object (1)</code> эмес, товардын өз аты көрүнүшү үчүн керек.</li>
        </ul>
        """
      },
      "analogy": {
        "title": {
          "ru": "Бланк анкеты для карточки товара",
          "ky": "Товардын маалымат барагы"
        },
        "content": {
          "ru": "Класс модели — это пустой типографский бланк с графами: «Название», «Цена», «Фотография», «Категория». Каждый раз, когда продавец публикует объявление, он заполняет этот бланк, и Django аккуратно сохраняет строчку в базу данных.",
          "ky": "Модель классы — бул атайын графалары бар анкета барагы сыяктуу: «Аты», «Баасы», «Сүрөтү», «Категориясы». Сатуучу жарнама кошкон сайын ошол графаларды толтурат, ал эми Django аны базага сактайт."
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  },

  # Step 7: Admin registration, migrations, and runserver!
  {
    "id": "drf_step7_admin_runserver",
    "title": {
      "ru": "Шаг 7: Регистрация в админке, миграции и запуск сайта!",
      "ky": "7-кадам: Админкага каттоо, миграциялар жана сайтты иштетүү!"
    },
    "theory": {
      "content": {
        "ru": """
        <p>Остался финальный победный аккорд: зарегистрировать модели в панели администратора, применить миграции и запустить локальный веб-сервер!</p>

        <h3>1. Регистрируем модели в lalafo_app/admin.py</h3>
        <p>Откройте файл <code>lalafo_app/admin.py</code> и добавьте регистрацию всех созданных моделей:</p>
        <pre><code>from django.contrib import admin
from .models import UserProfile, Category, SubCategory, Product

admin.site.register(UserProfile)
admin.site.register(Category)
admin.site.register(SubCategory)
admin.site.register(Product)</code></pre>

        <h3>2. Создаём и применяем миграции</h3>
        <p>В терминале выполняем две команды одну за другой:</p>
        <pre><code># 1. Django изучает models.py и готовит чертёж базы данных:
python manage.py makemigrations

# 2. Django создаёт реальные таблицы в файле db.sqlite3:
python manage.py migrate</code></pre>

        <h3>3. Создаём суперпользователя (Админа)</h3>
        <p>Чтобы иметь полный доступ ко всем товарам и категориям через панель управления:</p>
        <pre><code>python manage.py createsuperuser</code></pre>
        <p>Терминал попросит ввести:</p>
        <ul>
          <li><strong>Username:</strong> например, <code>admin</code></li>
          <li><strong>Email:</strong> можно нажать Enter или ввести <code>admin@gmail.com</code></li>
          <li><strong>Password:</strong> введите надёжный пароль (<em>внимание: при вводе символы не отображаются на экране — это сделано для безопасности! Просто введите пароль и нажмите Enter</em>).</li>
        </ul>

        <h3>4. ЗАПУСКАЕМ СЕРВЕР!</h3>
        <pre><code>python manage.py runserver</code></pre>

        <h3>5. Любуемся результатом в браузере!</h3>
        <ul>
          <li>Откройте ссылку <a href="http://127.0.0.1:8000/" target="_blank">http://127.0.0.1:8000/</a> — вы увидите стартовую страницу Django с ракетой! Сайт работает!</li>
          <li>Откройте панель администратора: <a href="http://127.0.0.1:8000/admin/" target="_blank">http://127.0.0.1:8000/admin/</a> — войдите под логином и паролем суперпользователя. Вы увидите разделы <strong>Categories</strong>, <strong>Sub categories</strong>, <strong>Products</strong> и <strong>User profiles</strong>. Попробуйте нажать <em>Add</em> и создать первую категорию с картинкой!</li>
        </ul>

        <div class="warning">
          <strong>💡 Как остановить сервер:</strong> чтобы вернуть терминал к работе, нажмите сочетание клавиш <code>Ctrl + C</code>.
        </div>
        """,
        "ky": """
        <p>Акыркы жыйынтыктоочу кадам калды: моделдерди админ панелге каттап, миграцияларды иштетип, сайттын өзүн браузерден көрөбүз!</p>

        <h3>1. lalafo_app/admin.py ичине моделдерди каттайбыз</h3>
        <p><code>lalafo_app/admin.py</code> файлын ачып, жазабыз:</p>
        <pre><code>from django.contrib import admin
from .models import UserProfile, Category, SubCategory, Product

admin.site.register(UserProfile)
admin.site.register(Category)
admin.site.register(SubCategory)
admin.site.register(Product)</code></pre>

        <h3>2. Миграцияларды даярдап, иштетебиз</h3>
        <p>Терминалда эки буйрукту биринин артынан бирин иштетебиз:</p>
        <pre><code># 1. Django models.py файлын окуп, базанын чиймесин даярдайт:
python manage.py makemigrations

# 2. Django db.sqlite3 файлында реалдуу таблицаларды курат:
python manage.py migrate</code></pre>

        <h3>3. Суперпользователь (Админ) түзөбүз</h3>
        <p>Сайттын башкаруу панелине кирүү үчүн:</p>
        <pre><code>python manage.py createsuperuser</code></pre>
        <p>Терминал сураган маалыматтарды киргизебиз:</p>
        <ul>
          <li><strong>Username:</strong> мисалы, <code>admin</code></li>
          <li><strong>Email:</strong> Enter бассаңыз болот же <code>admin@gmail.com</code></li>
          <li><strong>Password:</strong> сырсөз жазыңыз (<em>эскертүү: сырсөз жазылып жатканда экранда тамгалар көрүнбөйт — бул коопсуздук үчүн! Жөн гана жазып, Enter басыңыз</em>).</li>
        </ul>

        <h3>4. СЕРВЕРДИ ИШТЕТЕБИЗ!</h3>
        <pre><code>python manage.py runserver</code></pre>

        <h3>5. Жыйынтыкты браузерден көрөбүз!</h3>
        <ul>
          <li><a href="http://127.0.0.1:8000/" target="_blank">http://127.0.0.1:8000/</a> дарегин ачыңыз — ракетанын сүрөтү чыгат! Сайт иштеп жатат!</li>
          <li>Админ панелди ачыңыз: <a href="http://127.0.0.1:8000/admin/" target="_blank">http://127.0.0.1:8000/admin/</a> — админдин логин жана сырсөзүн терип кириңиз. Сиз <strong>Categories</strong>, <strong>Sub categories</strong>, <strong>Products</strong> жана <strong>User profiles</strong> бөлүмдөрүн көрөсүз. <em>Add</em> баскычын басып, биринчи категорияны жана сүрөттү кошуп көрүңүз!</li>
        </ul>

        <div class="warning">
          <strong>💡 Серверди кантип токтотуу керек:</strong> серверди токтотуу үчүн терминалда <code>Ctrl + C</code> баскычтарын басыңыз.
        </div>
        """
      },
      "analogy": {
        "title": {
          "ru": "Открытие дверей нового магазина",
          "ky": "Жаңы дүкөндүн ачылышы"
        },
        "content": {
          "ru": "Команда migrate залила фундамент и поставила полки магазина. createsuperuser назначил директора с главным ключом от дверей. А runserver включил свет, открыл жалюзи и объявил: «Магазин открыт для посетителей!»",
          "ky": "migrate буйругу дүкөндүн пайдубалын куюп, текчелерин койду. createsuperuser башкы ачкычты директорго берди. Ал эми runserver жарыкты күйгүзүп, эшикти ачты: «Дүкөн иштеп баштады!»"
        }
      }
    },
    "guidedPractice": [],
    "freePractice": []
  }
]

lesson8_full = {
  **lesson8_data,
  "topics": topics,
  "test": []
}

ts_content = "import { LessonContent } from '@/types/lesson';\n\nexport const lesson8: LessonContent = " + json.dumps(lesson8_full, ensure_ascii=False, indent=2) + ";\n"

output_path = 'src/data/lessons/lesson-8-drf.ts'
os.makedirs(os.path.dirname(output_path), exist_ok=True)
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(ts_content)

print(f"Generated {output_path} successfully. Total topics: {len(topics)}")

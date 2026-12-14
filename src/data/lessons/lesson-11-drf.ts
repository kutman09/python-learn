import type { LessonContent, Topic } from '@/types/lesson';

function code(snippet: string) {
  const escaped = snippet.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return `<pre style="overflow-x: auto; margin-bottom: 12px;"><code>${escaped.trim()}</code></pre>`;
}

function topic(
  id: string,
  ruTitle: string,
  kyTitle: string,
  ru: string,
  ky: string,
): Topic {
  return {
    id,
    title: { ru: ruTitle, ky: kyTitle },
    theory: { content: { ru, ky } },
    guidedPractice: [],
    freePractice: [],
  };
}

const install = code(`
python -m pip install django-filter
python -m pip install django-rest-swagger
python -m pip install drf-yasg
`);

const installedApps = code(`
'django_filters',
'rest_framework_swagger',
'drf_yasg',
`);

const globalPagination = code(`
REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS':
        'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10,
}
`);

const pageResponse = code(`
{
    "count": 12,
    "next": "http://127.0.0.1:8000/ru/api/products/?page=2",
    "previous": null,
    "results": [
        {"id": 1, "product_name": "Телефон", "price": 15000}
    ]
}
`);

const localPagination = code(`
from rest_framework.pagination import PageNumberPagination


class CategoryPagination(PageNumberPagination):
    page_size = 4


class ProductPagination(PageNumberPagination):
    page_size = 6


class ReviewPagination(PageNumberPagination):
    page_size = 5
`);

const paginationImports = code(`
from .pagination import (
    CategoryPagination, ProductPagination, ReviewPagination,
)
`);

const paginationViews = code(`
class CategoryListAPIView(generics.ListAPIView):
    queryset = Category.objects.all().order_by('id')
    serializer_class = CategorySerializer
    pagination_class = CategoryPagination


class ProductListAPIView(generics.ListAPIView):
    queryset = Product.objects.all().order_by('id')
    serializer_class = ProductSerializer
    pagination_class = ProductPagination


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by('id')
    serializer_class = ReviewSerializer
    pagination_class = ReviewPagination
`);

const filterClasses = code(`
from django_filters import rest_framework as filters
from .models import Category, SubCategory, Product, Review


class CategoryFilter(filters.FilterSet):
    class Meta:
        model = Category
        fields = {'category_name': ['exact', 'icontains']}


class SubCategoryFilter(filters.FilterSet):
    class Meta:
        model = SubCategory
        fields = {
            'category': ['exact'],
            'sub_name': ['exact', 'icontains'],
        }


class ProductFilter(filters.FilterSet):
    class Meta:
        model = Product
        fields = {
            'category': ['exact'],
            'product_name': ['exact', 'icontains'],
            'price': ['gte', 'lte'],
        }


class ReviewFilter(filters.FilterSet):
    class Meta:
        model = Review
        fields = {
            'product': ['exact'],
            'stars': ['exact'],
        }
`);

const filterImports = code(`
from django_filters.rest_framework import DjangoFilterBackend
from .filters import (
    CategoryFilter, SubCategoryFilter, ProductFilter, ReviewFilter,
)
`);

const filterRequests = code(`
/ru/api/categories/?category_name__icontains=электро
/ru/api/sub_categories/?category=1
/ru/api/products/?product_name=Телефон
/ru/api/products/?product_name__icontains=тел
/ru/api/products/?price__gte=1000&price__lte=20000
/ru/api/review/?product=1&stars=5
/ru/api/products/?category=1&page=2
`);

const filteredViews = code(`
class CategoryListAPIView(generics.ListAPIView):
    queryset = Category.objects.all().order_by('id')
    serializer_class = CategorySerializer
    pagination_class = CategoryPagination
    filter_backends = [DjangoFilterBackend]
    filterset_class = CategoryFilter


class SubCategoryListAPIView(generics.ListAPIView):
    queryset = SubCategory.objects.all().order_by('id')
    serializer_class = SubCategorySerializer
    filter_backends = [DjangoFilterBackend]
    filterset_class = SubCategoryFilter


class ProductListAPIView(generics.ListAPIView):
    queryset = Product.objects.all().order_by('id')
    serializer_class = ProductSerializer
    pagination_class = ProductPagination
    filter_backends = [DjangoFilterBackend]
    filterset_class = ProductFilter


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by('id')
    serializer_class = ReviewSerializer
    pagination_class = ReviewPagination
    filter_backends = [DjangoFilterBackend]
    filterset_class = ReviewFilter
`);

const permissionImports = code(`
from rest_framework.permissions import (
    SAFE_METHODS, AllowAny, IsAuthenticated,
    IsAdminUser, IsAuthenticatedOrReadOnly,
)
`);

const catalogPermission = code(`
class CategoryListAPIView(generics.ListAPIView):
    queryset = Category.objects.all().order_by('id')
    serializer_class = CategorySerializer
    pagination_class = CategoryPagination
    filter_backends = [DjangoFilterBackend]
    filterset_class = CategoryFilter
    permission_classes = [AllowAny]
`);

const samplePermissions = code(`
permission_classes = [AllowAny]
permission_classes = [IsAuthenticated]
permission_classes = [IsAdminUser]
permission_classes = [IsAuthenticatedOrReadOnly]
`);

const reviewPermissions = code(`
class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by('id')
    serializer_class = ReviewSerializer
    pagination_class = ReviewPagination
    filter_backends = [DjangoFilterBackend]
    filterset_class = ReviewFilter

    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [AllowAny()]
        return [IsAdminUser()]
`);

const rootUrls = code(`
from django.conf import settings
from django.conf.urls.i18n import i18n_patterns
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_yasg import openapi
from drf_yasg.views import get_schema_view
from rest_framework import permissions

schema_view = get_schema_view(
    openapi.Info(title="Avito", default_version='v1'),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

urlpatterns = [
    path(
        'docs/',
        schema_view.with_ui('swagger', cache_timeout=0),
        name='schema-swagger-ui',
    ),
    path(
        'api-auth/',
        include('rest_framework.urls', namespace='rest_framework'),
    ),
] + i18n_patterns(
    path('admin/', admin.site.urls),
    path('api/', include('avito_app.urls')),
) + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
`);

export const lesson11: LessonContent = {
  id: 'lesson-11',
  slug: 'lesson-11-drf',
  title: {
    ru: 'Занятие 11: Django REST Framework — пагинация, фильтры, права и Swagger',
    ky: '11-сабак: Django REST Framework — барактоо, чыпкалар, уруксаттар жана Swagger',
  },
  description: {
    ru: 'Продолжаем Avito. Делим списки на страницы, фильтруем товары и отзывы, проверяем права и открываем документацию API в Swagger.',
    ky: 'Avito уландысы. Тизмелерди барактарга бөлөбүз, товарлар менен пикирлерди чыпкалайбыз, уруксаттарды текшерип, Swagger аркылуу API документин ачабыз.',
  },
  topics: [
    topic(
      'drf4_step1_setup',
      'Шаг 1: Продолжаем проект Avito',
      '1-кадам: Avito долбоорун улантабыз',
      `
        <p>В занятии 10 мы добавили отзывы о товарах. Теперь будем отдавать данные частями, искать нужные записи, задавать права доступа и смотреть адреса API в Swagger.</p>
        <h3>Готовим проект</h3>
        <p>Активируйте прежнее виртуальное окружение. Откройте терминал рядом с <code>manage.py</code> и выполните команды:</p>
        ${install}
        <p>В <code>mysite/settings.py</code> добавьте эти строки в существующий список <code>INSTALLED_APPS</code>:</p>
        ${installedApps}
        <p><code>django-filter</code> обрабатывает параметры фильтрации, а <code>drf-yasg</code> создаёт схему Swagger 2.0 и открывает Swagger UI. <code>django-rest-swagger</code> из примера — устаревший пакет. Для маршрута <code>/docs/</code> он необязателен, поэтому его установку и строку <code>rest_framework_swagger</code> можно пропустить. Для проверки прав используем существующие аккаунты Django.</p>
        <p>В примерах файлы приложения лежат в <code>avito_app</code>. Если вы продолжаете проект с папкой <code>lalafo_app</code>, используйте её в каждом шаге и оставьте <code>include('lalafo_app.urls')</code> в главном <code>urls.py</code>.</p>
      `,
      `
        <p>10-сабакта товарларга пикирлерди кошконбуз. Эми маалыматты бөлүп беребиз, керектүү жазууларды издейбиз, кирүү укуктарын аныктайбыз жана API даректерин Swagger аркылуу көрөбүз.</p>
        <h3>Долбоорду даярдайбыз</h3>
        <p>Мурдагы виртуалдык чөйрөнү иштетиңиз. Терминалды <code>manage.py</code> турган папкада ачып, буйруктарды аткарыңыз:</p>
        ${install}
        <p><code>mysite/settings.py</code> ичиндеги <code>INSTALLED_APPS</code> тизмесине ушул саптарды кошуңуз:</p>
        ${installedApps}
        <p><code>django-filter</code> чыпканын параметрлерин иштетет, ал эми <code>drf-yasg</code> Swagger 2.0 схемасын түзүп, Swagger UI барагын ачат. Мисалдагы <code>django-rest-swagger</code> — эски пакет. Ал <code>/docs/</code> үчүн милдеттүү эмес. Аны орнотуучу буйрукту жана <code>rest_framework_swagger</code> сабын өткөрүп жиберсеңиз болот. Уруксаттарды текшерүүгө Django'догу даяр аккаунттарды колдонобуз.</p>
        <p>Мисалдарда тиркеменин файлдары <code>avito_app</code> папкасында. Сизде <code>lalafo_app</code> болсо, ар бир кадамда ошол папканы колдонуңуз жана башкы <code>urls.py</code> ичинде <code>include('lalafo_app.urls')</code> калтырыңыз.</p>
      `,
    ),
    topic(
      'drf4_step2_global_pagination',
      'Шаг 2: Готовая пагинация в settings.py',
      '2-кадам: settings.py ичиндеги даяр барактоо',
      `
        <p><strong>Пагинация</strong> делит длинный список на страницы. Например, при 12 товарах и размере страницы 10 первая страница содержит 10 товаров, а вторая — 2.</p>
        <h3>Включаем для всех списков</h3>
        <p>Добавьте этот блок в <code>mysite/settings.py</code>. Если словарь <code>REST_FRAMEWORK</code> уже существует, внесите в него эти два ключа:</p>
        ${globalPagination}
        <p><code>PageNumberPagination</code> — готовый класс DRF. <code>PAGE_SIZE</code> задаёт количество записей на страницу. <code>ListAPIView</code> и списки <code>ModelViewSet</code> используют эту настройку автоматически. Страница одного товара по-прежнему возвращает один объект.</p>
        <h3>Проверяем ответ</h3>
        <p>Запустите <code>python manage.py runserver</code> и откройте <code>http://127.0.0.1:8000/ru/api/products/</code>. Для второй страницы добавьте <code>?page=2</code>. Если записей не хватает для второй страницы, DRF вернёт <code>404</code>.</p>
        <p>Ниже сокращённый пример первой страницы. Показан один товар из <code>results</code>:</p>
        ${pageResponse}
        <p><code>count</code> — всего записей, <code>next</code> и <code>previous</code> — ссылки на соседние страницы или <code>null</code>, <code>results</code> — записи текущей страницы. Если фронтенд из занятия 9 читал массив целиком, теперь выводите карточки из <code>data.results</code>. Это касается и списков подкатегорий и отзывов.</p>
      `,
      `
        <p><strong>Барактоо</strong> узун тизмени барактарга бөлөт. Мисалы, 12 товар болуп, ар бир баракка 10 товардан көрсөтсөк, биринчи баракта 10, экинчисинде 2 товар чыгат.</p>
        <h3>Бардык тизмелер үчүн иштетебиз</h3>
        <p>Төмөнкү блокту <code>mysite/settings.py</code> файлына кошуңуз. <code>REST_FRAMEWORK</code> сөздүгү мурунтан бар болсо, ага ушул эки ачкычты кошуңуз:</p>
        ${globalPagination}
        <p><code>PageNumberPagination</code> — DRF'тин даяр классы. <code>PAGE_SIZE</code> бир барактагы жазуулардын санын аныктайт. <code>ListAPIView</code> жана <code>ModelViewSet</code> тизмелери бул жөндөөнү автоматтык колдонушат. Бир товардын дареги мурдагыдай бир объектти кайтарат.</p>
        <h3>Жоопту текшеребиз</h3>
        <p><code>python manage.py runserver</code> иштетип, <code>http://127.0.0.1:8000/ru/api/products/</code> дарегин ачыңыз. Экинчи барак үчүн <code>?page=2</code> кошуңуз. Экинчи баракка жазуу жетпесе, DRF <code>404</code> кайтарат.</p>
        <p>Төмөндө биринчи барактын кыскартылган мисалы берилди. <code>results</code> ичинен бир товар көрсөтүлдү:</p>
        ${pageResponse}
        <p><code>count</code> — жазуулардын жалпы саны, <code>next</code> жана <code>previous</code> — кийинки жана мурунку барактардын шилтемелери же <code>null</code>, <code>results</code> — учурдагы барактын жазуулары. 9-сабактагы фронтенд бүт массивди окуса, эми карточкаларды <code>data.results</code> ичинен чыгарыңыз. Бул ички категориялардын жана пикирлердин тизмелерине да тиешелүү.</p>
      `,
    ),
    topic(
      'drf4_step3_local_pagination',
      'Шаг 3: Отдельные классы в pagination.py',
      '3-кадам: pagination.py ичиндеги өзүнчө класстар',
      `
        <p>Для разных списков можно задать свои размеры страниц. Создайте <code>avito_app/pagination.py</code> рядом с <code>views.py</code>:</p>
        ${localPagination}
        <h3>Подключаем к классам из занятия 10</h3>
        <p>В начало <code>views.py</code> добавьте импорт:</p>
        ${paginationImports}
        <p>Обновите три существующих класса:</p>
        ${paginationViews}
        <p>Теперь категории идут по 4, товары по 6, отзывы по 5. У списка подкатегорий нет своего <code>pagination_class</code>, поэтому он берёт 10 из <code>settings.py</code>. Настройка класса имеет приоритет для этого списка. <code>order_by('id')</code> задаёт стабильный порядок записей.</p>
      `,
      `
        <p>Ар бир тизме үчүн барактын өлчөмүн өзүнчө койсо болот. <code>views.py</code> жанында <code>avito_app/pagination.py</code> файлын түзүңүз:</p>
        ${localPagination}
        <h3>10-сабактагы класстарга туташтырабыз</h3>
        <p><code>views.py</code> файлынын башына импорт кошуңуз:</p>
        ${paginationImports}
        <p>Мурдагы үч классты жаңыртыңыз:</p>
        ${paginationViews}
        <p>Эми бир баракта 4 категория, 6 товар же 5 пикир чыгат. Ички категориялардын өзүнүн <code>pagination_class</code> жөндөөсү жок болгондуктан, <code>settings.py</code> ичиндеги 10 колдонулат. Өзүнчө класстын жөндөөсү ошол тизме үчүн биринчи колдонулат. <code>order_by('id')</code> жазуулардын туруктуу иретин берет.</p>
      `,
    ),
    topic(
      'drf4_step4_filters',
      'Шаг 4: Фильтры в filters.py',
      '4-кадам: filters.py ичиндеги чыпкалар',
      `
        <p><strong>Фильтр</strong> оставляет только записи, которые подходят под условие. Создайте <code>avito_app/filters.py</code>:</p>
        ${filterClasses}
        <ul>
          <li><code>exact</code> — точное совпадение. Для <code>category</code> и <code>product</code> указываем ID связанной записи.</li>
          <li><code>icontains</code> — часть слова без учёта регистра. Например, «тел» найдёт «Телефон».</li>
          <li><code>gte</code> — больше или равно, <code>lte</code> — меньше или равно. Это нижняя и верхняя границы цены.</li>
        </ul>
        <p>Для точного совпадения параметр называется как поле, например <code>category</code>. Для остальных условий в адресе используется двойное подчёркивание, например <code>product_name__icontains</code>.</p>
      `,
      `
        <p><strong>Чыпка</strong> шартка туура келген жазууларды гана калтырат. <code>avito_app/filters.py</code> файлын түзүңүз:</p>
        ${filterClasses}
        <ul>
          <li><code>exact</code> — так дал келүү. <code>category</code> жана <code>product</code> үчүн байланышкан жазуунун ID номерин беребиз.</li>
          <li><code>icontains</code> — баш жана кичине тамгага карабай сөздүн бөлүгүн издөө. Мисалы, «тел» деген издөө «Телефонду» табат.</li>
          <li><code>gte</code> — чоң же барабар, <code>lte</code> — кичине же барабар. Булар баанын төмөнкү жана жогорку чеги.</li>
        </ul>
        <p>Так дал келүү үчүн параметр талаанын аты менен жазылат, мисалы <code>category</code>. Калган шарттарда даректе эки астыңкы сызык колдонулат, мисалы <code>product_name__icontains</code>.</p>
      `,
    ),
    topic(
      'drf4_step5_apply_filters',
      'Шаг 5: Подключаем и проверяем фильтрацию',
      '5-кадам: Чыпкаларды туташтырып, текшеребиз',
      `
        <p>В начало <code>avito_app/views.py</code> добавьте импорты:</p>
        ${filterImports}
        <p>Обновите классы списков и отзывов. <code>DjangoFilterBackend</code> читает параметры запроса, а <code>filterset_class</code> задаёт условия для конкретного класса:</p>
        ${filteredViews}
        <p>Оставьте <code>ProductDetailAPIView</code> в файле. Существующие адреса из занятия 10 остаются в <code>urls.py</code>.</p>
        <h3>Примеры адресов</h3>
        ${filterRequests}
        <p>Укажите ID и названия из своей базы. <code>&amp;</code> соединяет условия. Сначала DRF отбирает записи, затем делит найденное на страницы. Если на первой странице ничего не нашлось, <code>count</code> будет равен 0, а <code>results</code> будет пустым. В Avito поиск по переведённым названиям использует язык из адреса, например <code>/ru/</code>.</p>
      `,
      `
        <p><code>avito_app/views.py</code> файлынын башына импортторду кошуңуз:</p>
        ${filterImports}
        <p>Тизмелердин жана пикирлердин класстарын жаңыртыңыз. <code>DjangoFilterBackend</code> суроонун параметрлерин окуйт, ал эми <code>filterset_class</code> ошол класс үчүн шарттарды көрсөтөт:</p>
        ${filteredViews}
        <p><code>ProductDetailAPIView</code> файлда калат. 10-сабактагы даректер <code>urls.py</code> ичинде сакталат.</p>
        <h3>Даректердин мисалдары</h3>
        ${filterRequests}
        <p>Өз базаңыздагы ID номерлерин жана аталыштарды коюңуз. <code>&amp;</code> шарттарды бириктирет. DRF адегенде жазууларды тандап, андан соң табылган жазууларды барактарга бөлөт. Биринчи баракта эч нерсе табылбаса, <code>count</code> 0 болот жана <code>results</code> бош чыгат. Avito'до которулган аталыштар даректеги тил боюнча изделет, мисалы <code>/ru/</code>.</p>
      `,
    ),
    topic(
      'drf4_step6_permissions',
      'Шаг 6: Четыре готовых класса прав доступа',
      '6-кадам: Уруксаттардын төрт даяр классы',
      `
        <p><strong>Permission</strong> решает, можно ли выполнить действие. Django определяет, кто вошёл, а DRF проверяет его права.</p>
        <ul>
          <li><code>AllowAny</code> — допускает гостя и вошедшего пользователя. Доступные действия определяет сам класс API.</li>
          <li><code>IsAuthenticated</code> — пропускает только вошедших пользователей.</li>
          <li><code>IsAdminUser</code> — пропускает только вошедших сотрудников Django с <code>is_staff=True</code>. Роль <code>owner</code> в модели Avito не даёт этих прав.</li>
          <li><code>IsAuthenticatedOrReadOnly</code> — всем доступны <code>GET</code>, <code>HEAD</code> и <code>OPTIONS</code>. Для создания, изменения и удаления нужен вход. Этот класс сам по себе не проверяет автора записи.</li>
        </ul>
        <p>Импортируйте готовые классы в <code>avito_app/views.py</code>:</p>
        ${permissionImports}
        <h3>Указываем правило на конкретном представлении</h3>
        <p>В каждой строке ниже отдельный вариант. Для сравнения можно временно подставить один из них в <code>CategoryListAPIView</code>. У этого класса есть только чтение, поэтому для гостя <code>AllowAny</code> и <code>IsAuthenticatedOrReadOnly</code> дают одинаковый результат на <code>GET</code>:</p>
        ${samplePermissions}
        <p>Верните публичный доступ к каталогу, оставив один вариант:</p>
        ${catalogPermission}
        <h3>Открываем чтение отзывов всем, запись — сотрудникам</h3>
        <p>В занятии 10 отзывы мог менять гость. Теперь обновите <code>ReviewViewSet</code>. В одном классе разные правила удобно выбирать через <code>get_permissions()</code>:</p>
        ${reviewPermissions}
        <p><code>SAFE_METHODS</code> содержит методы чтения. Гости видят отзывы, а создавать, менять и удалять их могут только сотрудники. Проверку входа подключим в следующем шаге.</p>
      `,
      `
        <p><strong>Permission</strong> аракетке уруксат бар-жогун аныктайт. Django ким киргенин аныктайт, ал эми DRF анын укугун текшерет.</p>
        <ul>
          <li><code>AllowAny</code> — конокко да, кирген колдонуучуга да уруксат берет. Кайсы аракеттер бар экенин API классы аныктайт.</li>
          <li><code>IsAuthenticated</code> — кирген колдонуучуларга гана уруксат берет.</li>
          <li><code>IsAdminUser</code> — <code>is_staff=True</code> белгиси бар кирген Django кызматкерлерине гана уруксат берет. Avito моделиндеги <code>owner</code> ролу бул укукту бербейт.</li>
          <li><code>IsAuthenticatedOrReadOnly</code> — <code>GET</code>, <code>HEAD</code> жана <code>OPTIONS</code> баарына ачык. Түзүү, өзгөртүү жана өчүрүү үчүн кирүү керек. Бул класс жазуунун авторун өзүнчө текшербейт.</li>
        </ul>
        <p>Даяр класстарды <code>avito_app/views.py</code> файлына импорттоңуз:</p>
        ${permissionImports}
        <h3>Эрежени керектүү класста көрсөтөбүз</h3>
        <p>Төмөнкү ар бир сап өзүнчө вариант. Салыштыруу үчүн анын бирин убактылуу <code>CategoryListAPIView</code> ичине койсо болот. Бул класс окуу үчүн гана, ошондуктан коноктун <code>GET</code> суроосуна <code>AllowAny</code> жана <code>IsAuthenticatedOrReadOnly</code> бирдей натыйжа берет:</p>
        ${samplePermissions}
        <p>Каталогду кайра баарына ачык кылып, бир вариант калтырыңыз:</p>
        ${catalogPermission}
        <h3>Пикирлерди окуу баарына, өзгөртүү кызматкерлерге ачык</h3>
        <p>10-сабакта конок пикирди өзгөртө алчу. Эми <code>ReviewViewSet</code> классын жаңыртыңыз. Бир класста ар башка эрежелерди <code>get_permissions()</code> аркылуу тандайбыз:</p>
        ${reviewPermissions}
        <p><code>SAFE_METHODS</code> окуу ыкмаларын камтыйт. Коноктор пикирлерди көрө алышат, ал эми түзүү, өзгөртүү жана өчүрүү кызматкерлерге гана берилет. Кирүүнү кийинки кадамда туташтырабыз.</p>
      `,
    ),
    topic(
      'drf4_step7_swagger',
      'Шаг 7: Swagger и вход через Django',
      '7-кадам: Swagger жана Django аркылуу кирүү',
      `
        <p><strong>Swagger UI</strong> показывает маршруты, параметры и ответы API в браузере. <code>drf-yasg</code> строит для него схему OpenAPI 2.0.</p>
        <h3>Настраиваем схему в mysite/settings.py</h3>
        <p>Проверьте, что <code>drf_yasg</code> добавлен в <code>INSTALLED_APPS</code> на первом шаге. Если вы уже проходили прежнюю версию урока, уберите из настроек <code>drf_spectacular</code>, ключ <code>DEFAULT_SCHEMA_CLASS</code> с его <code>AutoSchema</code> и блок <code>SPECTACULAR_SETTINGS</code>. Ключи пагинации в <code>REST_FRAMEWORK</code> сохраните.</p>
        <h3>Добавляем адреса в главный mysite/urls.py</h3>
        ${rootUrls}
        <p><code>get_schema_view</code> задаёт название <strong>Avito</strong> и версию <code>v1</code>. <code>with_ui('swagger')</code> подключает интерфейс по <code>/docs/</code> без языкового префикса. <code>AllowAny</code> открывает документацию гостям. Права самих запросов по-прежнему определяются в <code>views.py</code>.</p>
        <p><code>api-auth/</code> добавляет готовые вход и выход для браузерного интерфейса DRF. Войдите существующим Django-пользователем. Обычный аккаунт для проверки можно создать в админке, оставив <code>is_staff</code> выключенным. Для проверки сотрудника подойдёт прежний суперпользователь.</p>
        <p>Если приложение называется <code>lalafo_app</code>, сохраните его имя в строке <code>include</code>. Раздача медиа остаётся снаружи <code>i18n_patterns</code>.</p>
      `,
      `
        <p><strong>Swagger UI</strong> API даректерин, параметрлерин жана жоопторун браузерде көрсөтөт. <code>drf-yasg</code> ага OpenAPI 2.0 схемасын түзөт.</p>
        <h3>mysite/settings.py ичинде схеманы жөндөйбүз</h3>
        <p>Биринчи кадамда <code>drf_yasg</code> <code>INSTALLED_APPS</code> тизмесине кошулганын текшериңиз. Сабактын эски нускасын аткарган болсоңуз, жөндөөлөрдөн <code>drf_spectacular</code>, анын <code>AutoSchema</code> классын көрсөткөн <code>DEFAULT_SCHEMA_CLASS</code> ачкычын жана <code>SPECTACULAR_SETTINGS</code> блогун алып салыңыз. <code>REST_FRAMEWORK</code> ичиндеги барактоо жөндөөлөрүн калтырыңыз.</p>
        <h3>Башкы mysite/urls.py файлына даректерди кошобуз</h3>
        ${rootUrls}
        <p><code>get_schema_view</code> <strong>Avito</strong> атын жана <code>v1</code> нускасын көрсөтөт. <code>with_ui('swagger')</code> интерфейсти тил префикси жок <code>/docs/</code> дарегине туташтырат. <code>AllowAny</code> документти конокторго да ачат. Суроолордун өзүнө уруксат <code>views.py</code> ичинде аныкталат.</p>
        <p><code>api-auth/</code> DRF'тин браузер барагына даяр кирүү жана чыгуу мүмкүнчүлүгүн кошот. Мурдагы Django аккаунту менен кириңиз. Текшерүү үчүн кадимки аккаунтту админкадан түзүп, <code>is_staff</code> белгисин өчүк калтырсаңыз болот. Кызматкер катары мурдагы суперколдонуучу жарайт.</p>
        <p>Тиркеменин аты <code>lalafo_app</code> болсо, <code>include</code> сабында ошол ат калат. Медиа файлдарды берүү <code>i18n_patterns</code> сыртында калат.</p>
      `,
    ),
    topic(
      'drf4_step8_verify',
      'Шаг 8: Проверяем Swagger и доступ к отзывам',
      '8-кадам: Swagger жана пикирлерге уруксатты текшеребиз',
      `
        <h3>Смотрим ответ в Swagger</h3>
        <p>Запустите <code>python manage.py runserver</code>. Откройте <a href="http://127.0.0.1:8000/docs/" target="_blank" rel="noopener noreferrer">/docs/</a>. Найдите <strong>GET /products/</strong>. Swagger показывает общий префикс отдельно, например <code>/ky/api</code>, если выбран кыргызский язык. Нажмите <strong>Try it out</strong>, введите <code>1</code> в поле <code>page</code> и <code>1000</code> в поле <code>price__gte</code>, затем нажмите <strong>Execute</strong>. В ответе будут <code>count</code> и <code>results</code>.</p>
        <p>Схема доступна по <code>/docs/?format=openapi</code>. Если Swagger не показывает поля <code>django-filter</code>, проверьте фильтр напрямую, открыв <code>/ru/api/products/?price__gte=1000</code>.</p>
        <h3>Сравниваем права в браузерном API</h3>
        <p>Откройте <a href="http://127.0.0.1:8000/ru/api/review/" target="_blank" rel="noopener noreferrer">/ru/api/review/</a> в обычном браузере. Через <strong>Log in</strong> и <strong>Log out</strong> проверьте три варианта:</p>
        <ul>
          <li>Гость видит список отзывов, форма добавления недоступна.</li>
          <li>Обычный пользователь после входа тоже видит только чтение.</li>
          <li>Сотрудник видит форму добавления, а на странице отдельного отзыва может его изменить или удалить.</li>
        </ul>
        <p>Эти шаги меняют обработку запросов, поэтому новые миграции для них не нужны.</p>
      `,
      `
        <h3>Swagger аркылуу жоопту көрөбүз</h3>
        <p><code>python manage.py runserver</code> иштетиңиз. <a href="http://127.0.0.1:8000/docs/" target="_blank" rel="noopener noreferrer">/docs/</a> ачыңыз. <strong>GET /products/</strong> суроосун табыңыз. Swagger жалпы префиксти өзүнчө көрсөтөт, мисалы кыргыз тили тандалса <code>/ky/api</code> болот. <strong>Try it out</strong> басып, <code>page</code> талаасына <code>1</code>, <code>price__gte</code> талаасына <code>1000</code> жазыңыз да, <strong>Execute</strong> басыңыз. Жоопто <code>count</code> жана <code>results</code> чыгат.</p>
        <p>Схема <code>/docs/?format=openapi</code> дарегинде жеткиликтүү. Swagger <code>django-filter</code> талааларын көрсөтпөсө, <code>/ru/api/products/?price__gte=1000</code> дарегин ачып, чыпканы түз текшериңиз.</p>
        <h3>Браузердеги API аркылуу уруксаттарды салыштырабыз</h3>
        <p>Кадимки браузерде <a href="http://127.0.0.1:8000/ru/api/review/" target="_blank" rel="noopener noreferrer">/ru/api/review/</a> ачыңыз. <strong>Log in</strong> жана <strong>Log out</strong> аркылуу үч вариантты текшериңиз:</p>
        <ul>
          <li>Конок пикирлердин тизмесин көрөт, кошуу формасы жеткиликтүү эмес.</li>
          <li>Кадимки колдонуучу киргенден кийин да окуй гана алат.</li>
          <li>Кызматкер кошуу формасын көрөт. Өзүнчө пикирдин барагында аны өзгөртө же өчүрө алат.</li>
        </ul>
        <p>Бул кадамдар суроолорду иштетүүнү өзгөртөт, ошондуктан жаңы миграция керек эмес.</p>
      `,
    ),
  ],
  summary: [
    {
      ru: 'PageNumberPagination можно задать глобально в settings.py или отдельно для каждого списка через pagination.py.',
      ky: 'PageNumberPagination классын settings.py ичинде жалпы же pagination.py аркылуу ар бир тизме үчүн өзүнчө жөндөсө болот.',
    },
    {
      ru: 'FilterSet описывает правила поиска по названию, категории, цене, товару и оценке. В ответе текущая страница находится в results.',
      ky: 'FilterSet аталыш, категория, баа, товар жана баалоо боюнча издөө эрежелерин сүрөттөйт. Учурдагы барактын жазуулары results ичинде болот.',
    },
    {
      ru: 'AllowAny, IsAuthenticated, IsAdminUser и IsAuthenticatedOrReadOnly задают разные права. В нашем примере отзывы читают все, а управляют ими сотрудники Django.',
      ky: 'AllowAny, IsAuthenticated, IsAdminUser жана IsAuthenticatedOrReadOnly ар башка укуктарды берет. Биздин мисалда пикирлерди баары окуйт, Django кызматкерлери гана башкарат.',
    },
    {
      ru: 'drf-yasg открывает Swagger UI по /docs/. Для проверки входа подходят существующие Django-аккаунты.',
      ky: 'drf-yasg Swagger UI барагын /docs/ дарегинде ачат. Кирүүнү текшерүүгө мурдагы Django аккаунттары жарайт.',
    },
  ],
  test: [],
};

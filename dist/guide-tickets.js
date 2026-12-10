(() => {
  'use strict';
  // Concise paraphrases of the photographed tickets, not invented replacements.
  window.EXAM_TICKETS = [
    {
      id: 5,
      ru: {items: [
        {text: 'Объясни доступ локальных и анонимных классов к переменным внешнего метода и правило effectively final.', units: ['oop', 'lambdas']},
        {text: 'Опиши пузырьковую сортировку, сортировку выбором и слиянием. Сравни временную сложность и назови алгоритм, на котором основан Collections.sort.', units: ['collections']},
        {text: 'Прочитай data.txt через BufferedReader и try-with-resources. Выведи число строк и общее число символов без символов конца строки. Если файла нет, выведи понятное сообщение.', units: ['file-flow', 'exceptions']}
      ]},
      kk: {items: [
        {text: 'Локалды және анонимді кластардың сыртқы әдіс айнымалыларына қол жеткізуін және effectively final ережесін түсіндір.', units: ['oop', 'lambdas']},
        {text: 'Көпіршікті, таңдау және біріктіру арқылы сұрыптауды сипатта. Уақыт күрделілігін салыстырып, Collections.sort негізіндегі алгоритмді ата.', units: ['collections']},
        {text: 'data.txt файлын BufferedReader және try-with-resources арқылы оқы. Жолдар санын және жол соңы таңбаларын қоспай, барлық таңбалар санын шығар. Файл жоқ болса, түсінікті хабарлама шығар.', units: ['file-flow', 'exceptions']}
      ]}
    },
    {
      id: 8,
      ru: {items: [
        {text: 'Сравни интерфейс и абстрактный класс в таблице. Обоснуй, в каких случаях выбирать каждый из них.', units: ['oop']},
        {text: 'Опиши библиотеки обработки данных Apache Commons Math, Weka и Smile и сравни их назначение.', units: ['weka']},
        {text: 'Для введённого предложения найди число слов и самое длинное слово с помощью split. Пример: «Java тілі өте қызық» — 4 слова, самое длинное: «қызық».', units: ['strings']}
      ]},
      kk: {items: [
        {text: 'Интерфейс пен абстрактілі класты кесте түрінде салыстыр. Әрқайсысын қай жағдайда таңдау керегін негізде.', units: ['oop']},
        {text: 'Деректерді өңдеуге арналған Apache Commons Math, Weka және Smile кітапханаларын сипаттап, міндеттерін салыстыр.', units: ['weka']},
        {text: 'Енгізілген сөйлемдегі сөздер санын және ең ұзын сөзді split арқылы тап. Мысалы: «Java тілі өте қызық» — 4 сөз, ең ұзыны: «қызық».', units: ['strings']}
      ]}
    },
    {
      id: 13,
      ru: {items: [
        {text: 'Объясни неизменяемость String, пул строк и различие между == и equals.', units: ['strings']},
        {text: 'Расскажи о Weka Explorer, Experimenter и Java API. Объясни назначение Instances, Instance и Attribute.', units: ['weka']},
        {text: 'Создай абстрактный Shape с методом area() и классы Circle и Rectangle. Помести три объекта в Shape[] и выведи их площади.', units: ['oop']}
      ]},
      kk: {items: [
        {text: 'String өзгермейтінін, жолдар пулын және == пен equals айырмашылығын түсіндір.', units: ['strings']},
        {text: 'Weka Explorer, Experimenter және Java API туралы айт. Instances, Instance және Attribute не үшін керегін түсіндір.', units: ['weka']},
        {text: 'area() әдісі бар абстрактілі Shape және Circle, Rectangle кластарын жаса. Үш объектіні Shape[] массивіне салып, аудандарын шығар.', units: ['oop']}
      ]}
    },
    {
      id: 23,
      ru: {items: [
        {text: 'Объясни, как создать собственный класс исключения и когда он нужен.', units: ['exceptions']},
        {text: 'Объясни принцип дерева решений J48/C4.5, энтропию и информационный выигрыш.', units: ['decision-tree']},
        {text: 'Создай интерфейс Greeting с методом String greet(String name). Реализуй его анонимным классом и лямбдой, вызови обе реализации с именем «Айдос». Одним предложением объясни различие подходов.', units: ['lambdas', 'oop']}
      ]},
      kk: {items: [
        {text: 'Өзің анықтайтын ерекше жағдай класын қалай жасауға болатынын және оның қашан керегін түсіндір.', units: ['exceptions']},
        {text: 'J48/C4.5 шешім ағашының жұмыс принципін, энтропияны және ақпарат өсімін түсіндір.', units: ['decision-tree']},
        {text: 'String greet(String name) әдісі бар Greeting интерфейсін жаса. Оны анонимді класс және лямбда арқылы іске асырып, екеуін де «Айдос» атымен шақыр. Екі тәсілдің айырмасын бір сөйлеммен түсіндір.', units: ['lambdas', 'oop']}
      ]}
    },
    {
      id: 30,
      ru: {items: [
        {text: 'Объясни методы Scanner nextInt(), nextLine() и hasNext(), их применение и типичные ошибки при совместном использовании.', units: ['file-flow', 'strings']},
        {text: 'Объясни устройство искусственной нейронной сети и работу нейрона.', units: ['neuron']},
        {text: 'Создай аннотацию Author с name и year, доступную во время выполнения (RUNTIME) и применимую к классу (TYPE). Пометь ею Report и прочитай значения через reflection.', units: ['annotations']}
      ]},
      kk: {items: [
        {text: 'Scanner класының nextInt(), nextLine() және hasNext() әдістерін, қолданылуын және бірге пайдаланудағы жиі қателерді түсіндір.', units: ['file-flow', 'strings']},
        {text: 'Жасанды нейрондық желінің құрылысын және нейронның жұмысын түсіндір.', units: ['neuron']},
        {text: 'name және year өрістері бар Author аннотациясын жаса. Ол орындау кезінде қолжетімді (RUNTIME), класқа қолданылатын (TYPE) болсын. Report класын осы аннотациямен белгілеп, мәндерін reflection арқылы оқы.', units: ['annotations']}
      ]}
    },
    {
      id: 31,
      ru: {items: [
        {text: 'Сравни PrintWriter и PrintStream. Объясни назначение System.in, System.out и System.err.', units: ['advanced-files']},
        {text: 'Объясни функции активации нейросетей и случаи их применения.', units: ['neuron']},
        {text: 'Создай InvalidAgeException для возраста вне диапазона 0–120. Проверь возраст 25 и −5, обработай ошибку и используй finally.', units: ['exceptions']}
      ]},
      kk: {items: [
        {text: 'PrintWriter мен PrintStream-ді салыстыр. System.in, System.out және System.err міндеттерін түсіндір.', units: ['advanced-files']},
        {text: 'Нейрондық желілердің активация функцияларын және қолданылатын жағдайларын түсіндір.', units: ['neuron']},
        {text: 'Жас 0–120 аралығынан тыс болса, InvalidAgeException тудыратын бағдарлама жаса. 25 және −5 жастарын тексеріп, қатені өңде және finally қолдан.', units: ['exceptions']}
      ]}
    },
    {
      id: 32,
      ru: {items: [
        {text: 'Объясни Path, Paths и Files и сравни их с java.io.File.', units: ['advanced-files']},
        {text: 'Объясни MSE, cross-entropy, градиент и обратное распространение ошибки.', units: ['training']},
        {text: 'Найди 23 бинарным поиском в массиве {2, 5, 8, 12, 16, 23, 38, 56, 72, 91}: своей реализацией и через Arrays.binarySearch. В своей реализации выводи low, high и mid.', units: ['collections']}
      ]},
      kk: {items: [
        {text: 'Path, Paths және Files ұғымдарын түсіндіріп, java.io.File-мен салыстыр.', units: ['advanced-files']},
        {text: 'MSE, cross-entropy, градиент және қатені кері тарату ұғымдарын түсіндір.', units: ['training']},
        {text: '{2, 5, 8, 12, 16, 23, 38, 56, 72, 91} массивінен 23 санын өзің жазған бинарлық іздеумен және Arrays.binarySearch арқылы тап. Өз іске асыруыңда low, high және mid мәндерін шығар.', units: ['collections']}
      ]}
    },
    {
      id: 33,
      ru: {items: [
        {text: 'Объясни сериализацию объектов, Serializable, ObjectOutputStream, transient и serialVersionUID.', units: ['advanced-files']},
        {text: 'Объясни SGD, Adam, learning rate, epoch и batch.', units: ['training']},
        {text: 'Построй столбчатую диаграмму через XChart или JFreeChart: Java — 82, Algorithms — 75, DB — 68, Networks — 71. Подпиши оси.', units: ['charts']}
      ]},
      kk: {items: [
        {text: 'Объектілерді сериализациялауды, Serializable, ObjectOutputStream, transient және serialVersionUID ұғымдарын түсіндір.', units: ['advanced-files']},
        {text: 'SGD, Adam, learning rate, epoch және batch ұғымдарын түсіндір.', units: ['training']},
        {text: 'XChart немесе JFreeChart арқылы бағанды диаграмма сал: Java — 82, Algorithms — 75, DB — 68, Networks — 71. Осьтерге атау бер.', units: ['charts']}
      ]}
    },
    {
      id: 35,
      ru: {items: [
        {text: 'Объясни чтение CSV, разделение строки, преобразование значений в числа и запись результата.', units: ['file-flow', 'strings']},
        {text: 'Объясни настройку нейросети в DL4J, DenseLayer и OutputLayer.', units: ['dl4j']},
        {text: 'Преобразуй две строки в целые числа и выполни деление. Отдельно обработай NumberFormatException и ArithmeticException, используй finally. Проверь пары «10», «abc» и «10», «0».', units: ['exceptions', 'strings']}
      ]},
      kk: {items: [
        {text: 'CSV оқуды, жолды бөліктерге бөлуді, мәндерді санға айналдыруды және нәтижені жазуды түсіндір.', units: ['file-flow', 'strings']},
        {text: 'DL4J-дегі нейрондық желіні баптауды, DenseLayer және OutputLayer қабаттарын түсіндір.', units: ['dl4j']},
        {text: 'Екі жолды бүтін санға айналдырып, бөлуді орында. NumberFormatException мен ArithmeticException-ды бөлек өңдеп, finally қолдан. «10», «abc» және «10», «0» жұптарын тексер.', units: ['exceptions', 'strings']}
      ]}
    },
    {
      id: 36,
      ru: {items: [
        {text: 'Опиши иерархию Java Collections Framework: Iterable, Collection, List, Set, Queue и Map.', units: ['collections']},
        {text: 'Объясни структуру INDArray в библиотеке ND4J и сходство с массивом NumPy.', units: ['dl4j']},
        {text: 'Видимая часть задания: создай Calculator с аннотацией @FunctionalInterface и методом int calculate(int a, int b).', units: ['lambdas']}
      ], note: 'Продолжение практического задания на фото закрыто. Здесь приведена только читаемая часть; дополнительные требования неизвестны.'},
      kk: {items: [
        {text: 'Java Collections Framework иерархиясын сипатта: Iterable, Collection, List, Set, Queue және Map.', units: ['collections']},
        {text: 'ND4J кітапханасындағы INDArray құрылымын және NumPy массивіне ұқсастығын түсіндір.', units: ['dl4j']},
        {text: 'Тапсырманың көрінетін бөлігі: @FunctionalInterface аннотациясы және int calculate(int a, int b) әдісі бар Calculator интерфейсін жаса.', units: ['lambdas']}
      ], note: 'Фотода практикалық тапсырманың жалғасы жабылып қалған. Мұнда тек оқылатын бөлігі берілген; қосымша талаптары белгісіз.'}
    }
  ];
})();

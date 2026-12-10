/* Guided preparation from the readable photographed tickets.
   Ticket numbers are topic associations, not a prediction of a future exam.
   Practice solutions use Java 17 syntax and identical output in both languages. */
(function () {
  const units = [];
  const term = (word, meaning) => ({ word, meaning });
  const step = (title, text, code, output, trace) => {
    const result = { title, text };
    if (code !== undefined) result.code = code;
    if (output !== undefined) result.output = output;
    if (trace !== undefined) result.trace = trace;
    return result;
  };
  function add(id, topic, tickets, minutes, ru, kk, solution, test) {
    ru.practice.solution = solution;
    kk.practice.solution = solution;
    ru.steps.forEach((item, index) => {
      if (item.code !== undefined) kk.steps[index].code = item.code;
      if (item.output !== undefined) kk.steps[index].output = item.output;
    });
    units.push({ id, topic, tickets, minutes, ru, kk, test });
  }

  add('strings', 'strings', [8, 13], 20, {
    title: 'Строки: сравнить, разделить, найти',
    goal: 'Разобраться, что хранит String, и самостоятельно найти самое длинное слово.',
    why: 'Чтобы найти город в записи или слово в предложении, нужно сначала разобрать текст. В билете 13 спрашивают неизменяемость, пул строк и сравнение; в билете 8 нужно разделить предложение на слова.',
    terms: [
      term('String', 'Класс для текста. Переменная хранит ссылку на текстовый объект.'),
      term('Неизменяемость', 'Содержимое созданного String не меняется. Результат обработки нужно сохранить или использовать.'),
      term('Пул строк', 'Область, где одинаковые строковые литералы могут использовать один общий объект.'),
      term('== и equals()', 'Для ссылок == проверяет один и тот же объект, а String.equals проверяет одинаковый текст.'),
      term('split()', 'Разделяет строку на массив частей по правилу-разделителю.'),
      term('length()', 'Возвращает длину строки. У массива длина записывается без скобок: words.length.')
    ],
    steps: [
      step('1. Изменяется переменная, а не старый текст', 'trim() убирает обычные пробелы по краям и возвращает результат. Первый вызов ниже теряет результат. Во втором случае переменная s начинает ссылаться на обработанную строку.', 'String s = "  Java  ";\ns.trim();\nSystem.out.println("[" + s + "]");\ns = s.trim();\nSystem.out.println("[" + s + "]");', '[  Java  ]\n[Java]'),
      step('2. Содержание и ссылка — разные проверки', 'Литералы "Java" используют пул. new String явно создаёт отдельный объект с тем же текстом. Поэтому совпадение результата == для литералов не делает его правильным способом сравнивать введённые строки.', 'String a = "Java";\nString b = "Java";\nString c = new String("Java");\nSystem.out.println(a == b);\nSystem.out.println(a == c);\nSystem.out.println(a.equals(c));', 'true\nfalse\ntrue'),
      step('3. Получаем массив слов', 'Scanner(System.in) читает ввод с клавиатуры, nextLine() берёт одну целую строку. После trim() проверяем isEmpty(): это проверка пустой строки. Правило \\s+ означает один или несколько пробельных символов; в Java обратный слеш удваивается. По нашему условию знаков препинания нет.', 'String text = "  Java   is fun  ".trim();\nString[] words = text.split("\\s+");\nSystem.out.println(words.length);', '3', ['trim удаляет пробелы только с краёв.', 'split создаёт части Java, is, fun.', 'words.length равна 3: это количество частей, а не букв.']),
      step('4. Сохраняем лучший результат', 'Цикл for (String word : words) перебирает все слова. longest хранит самое длинное из уже просмотренных. Строгое > оставляет первое слово при одинаковой длине. Начальная пустая строка имеет длину 0.', 'String longest = "";\nfor (String word : words) {\n    if (word.length() > longest.length()) {\n        longest = word;\n    }\n}', undefined, ['Java длиннее пустой строки → сохраняем Java.', 'is короче Java → ничего не меняем.', 'fun короче Java → итог Java.'])
    ],
    recall: { question: 'Почему a.equals(c) может быть true, когда a == c даёт false?', answer: 'Это разные объекты, но внутри них одинаковый текст. equals сравнивает содержимое, == — ссылки.' },
    practice: {
      prompt: 'С клавиатуры вводится одна строка из слов и пробелов без знаков препинания. Выведи количество слов, затем самое длинное слово. При равной длине выбери первое. Для пустой строки или строки из пробелов выведи 0 и NONE. Пример ввода: Java language is fun.',
      hint: 'Сначала trim и проверка isEmpty. Затем split("\\s+") и переменная longest перед циклом.',
      explanation: 'Пустой ввод обрабатывается до split. Для остальных строк цикл обновляет longest только при строго большей длине. return завершает main после вывода ответа для пустого ввода.',
      expected: '4\nlanguage'
    }
  }, {
    title: 'Жолдар: салыстыру, бөлу, іздеу',
    goal: 'String нені сақтайтынын түсініп, ең ұзын сөзді өз бетіңше табу.',
    why: 'Жазбадан қаланы немесе сөйлемнен сөзді табу үшін алдымен мәтінді бөліп түсіну керек. 13-билетте өзгермейтін жол, жолдар пулы және салыстыру сұралады; 8-билетте сөйлемді сөздерге бөлу керек.',
    terms: [
      term('String', 'Мәтінге арналған класс. Айнымалы мәтіндік объектіге сілтемені сақтайды.'),
      term('Өзгермейтіндік', 'Жасалған String мазмұны өзгермейді. Өңдеу нәтижесін сақтау немесе пайдалану керек.'),
      term('Жолдар пулы', 'Бірдей жолдық литералдар бір ортақ объектіні пайдалана алатын аймақ.'),
      term('== және equals()', 'Сілтемелер үшін == бір объект екенін, ал String.equals мәтіннің бірдей екенін тексереді.'),
      term('split()', 'Бөлгіш ережесі бойынша жолды бөліктер массивіне бөледі.'),
      term('length()', 'Жол ұзындығын қайтарады. Массив ұзындығы жақшасыз жазылады: words.length.')
    ],
    steps: [
      step('1. Ескі мәтін емес, айнымалы өзгереді', 'trim() шеттердегі кәдімгі бос орындарды алып, нәтиже қайтарады. Төмендегі бірінші шақырудың нәтижесі сақталмайды. Екінші жағдайда s айнымалысы өңделген жолға сілтей бастайды.', 'String s = "  Java  ";\ns.trim();\nSystem.out.println("[" + s + "]");\ns = s.trim();\nSystem.out.println("[" + s + "]");', '[  Java  ]\n[Java]'),
      step('2. Мазмұн мен сілтеме бөлек тексеріледі', '"Java" литералдары пулды пайдаланады. new String дәл сондай мәтіні бар бөлек объект жасайды. Сондықтан литералдар үшін == нәтижесінің сәйкес келуі оны енгізілген мәтінді салыстыруға дұрыс тәсіл етпейді.', 'String a = "Java";\nString b = "Java";\nString c = new String("Java");\nSystem.out.println(a == b);\nSystem.out.println(a == c);\nSystem.out.println(a.equals(c));', 'true\nfalse\ntrue'),
      step('3. Сөздер массивін аламыз', 'Scanner(System.in) пернетақтадан оқиды, nextLine() бір толық жолды алады. trim() кейін isEmpty() арқылы жолдың бос екенін тексереміз. \\s+ ережесі бір немесе бірнеше бос аралық таңбасын білдіреді; Java ішінде кері қиғаш сызық екі рет жазылады. Біздің шартта тыныс белгілері жоқ.', 'String text = "  Java   is fun  ".trim();\nString[] words = text.split("\\s+");\nSystem.out.println(words.length);', '3', ['trim бос орындарды тек шеттерден жояды.', 'split Java, is, fun бөліктерін жасайды.', 'words.length = 3: бұл әріптер емес, бөліктер саны.']),
      step('4. Ең жақсы нәтижені сақтаймыз', 'for (String word : words) циклі барлық сөзді қарайды. longest осы уақытқа дейінгі ең ұзын сөзді сақтайды. Қатаң > шарты ұзындықтары тең болса, алғашқы сөзді қалдырады. Бастапқы бос жолдың ұзындығы 0.', 'String longest = "";\nfor (String word : words) {\n    if (word.length() > longest.length()) {\n        longest = word;\n    }\n}', undefined, ['Java бос жолдан ұзын → Java сақталады.', 'is Java сөзінен қысқа → өзгеріс жоқ.', 'fun Java сөзінен қысқа → нәтиже Java.'])
    ],
    recall: { question: 'a == c false болғанда a.equals(c) неге true болуы мүмкін?', answer: 'Объектілер бөлек, бірақ мәтіндері бірдей. equals мазмұнды, == сілтемелерді салыстырады.' },
    practice: {
      prompt: 'Пернетақтадан тыныс белгілерінсіз, сөздер мен бос орындардан тұратын бір жол енгізіледі. Сөздер санын, одан кейін ең ұзын сөзді шығар. Ұзындықтары тең болса, алғашқы сөзді таңда. Жол бос немесе тек бос орындардан тұрса, 0 және NONE шығар. Енгізу мысалы: Java language is fun.',
      hint: 'Алдымен trim және isEmpty тексеруі. Содан кейін split("\\s+") және цикл алдында longest айнымалысы.',
      explanation: 'Бос енгізу split шақырылғанға дейін өңделеді. Қалған жолдарда цикл longest мәнін тек ұзындығы қатаң үлкен болғанда жаңартады. return бос енгізуге жауап шығарған соң main жұмысын аяқтайды.',
      expected: '4\nlanguage'
    }
  }, `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in, "UTF-8");
        String text = scan.nextLine().trim();
        if (text.isEmpty()) {
            System.out.println(0);
            System.out.println("NONE");
            return;
        }
        String[] words = text.split("\\s+");
        String longest = "";
        for (String word : words) {
            if (word.length() > longest.length()) {
                longest = word;
            }
        }
        System.out.println(words.length);
        System.out.println(longest);
    }
}`, { stdin: 'Java language is fun\n', stdout: '4\nlanguage\n', files: {}, outputFiles: {} });

  add('file-flow', 'files', [5, 35], 25, {
    title: 'Файл: прочитать → разделить → записать',
    goal: 'Проследить путь одной записи от файла до результата и не потеряться во вложенных блоках.',
    why: 'Так программа сама отбирает нужные записи из списка людей и сохраняет результат, вместо ручного копирования. Билет 35 спрашивает цепочку обработки текста, билет 5 — BufferedReader с подсчётом строк и символов.',
    terms: [
      term('File', 'Описание пути к файлу. new File сам не читает содержимое и не создаёт файл на диске.'),
      term('Scanner', 'Читатель: hasNextLine проверяет наличие следующей строки, nextLine забирает её.'),
      term('UTF-8', 'Правило преобразования байтов файла в текст и обратно. При чтении и записи выбираем одну кодировку.'),
      term('Integer.parseInt', 'Преобразует текст вроде "19" в целое число 19.'),
      term('PrintWriter', 'Записывает текст. println добавляет строку; обычное открытие существующего файла очищает старое содержимое.'),
      term('BufferedReader', 'Читает текст с буфером. readLine возвращает строку без её окончания, а в конце файла — null.')
    ],
    steps: [
      step('1. Открываем источник и результат', 'Относительный путь input.txt отсчитывается от рабочей папки запущенной программы. try (...) — конструкция с ресурсами: она сама закрывает читатель и писатель при выходе, в том числе при ошибке. StandardCharsets.UTF_8 — готовая константа кодировки. IOException обозначает возможную ошибку ввода/вывода; throws передаёт её вызывающему коду, не исправляя её.', 'try (Scanner scan = new Scanner(new File("input.txt"), "UTF-8");\n     PrintWriter out = new PrintWriter("output.txt", StandardCharsets.UTF_8)) {\n    // Чтение и запись здесь.\n}'),
      step('2. Одна итерация — одна запись', 'Вход имеет простой формат имя;возраст;город, без кавычек и разделителей внутри полей. split(";", -1) сохраняет даже пустые поля в конце. Сначала получаем текст возраста, затем число. Индексы массива начинаются с нуля.', 'String line = "Ali;19;Astana";\nString[] parts = line.split(";", -1);\nString name = parts[0].trim();\nint age = Integer.parseInt(parts[1].trim());\nString city = parts[2].trim();', undefined, ['parts[0] → Ali: имя.', 'parts[1] → "19"; parseInt → число 19.', 'parts[2] → Astana: город.']),
      step('3. Записываем каждого подходящего внутри цикла', 'Условие проверяется отдельно для каждой записи. out.println расположен внутри if, чтобы сохранить всех подходящих людей. Счётчик увеличивается там же. Его итог печатается после while, когда весь файл уже прочитан.', 'while (scan.hasNextLine()) {\n    String line = scan.nextLine();\n    // Разделить line и получить name, age, city.\n    if (age >= 18 && city.equals("Astana")) {\n        out.println(name + ";" + age);\n        count++;\n    }\n}'),
      step('4. Как устроен вариант с BufferedReader', 'Files.newBufferedReader открывает текстовый файл по Path, который можно получить через Path.of. После readLine проверяем null: это конец файла, а не пустая строка. Каждая прочитанная строка увеличивает lines; её length() прибавляется к chars. Переводы строк не прибавляются, потому что readLine их уже убрал. length считает кодовые единицы UTF-16: для обычных букв и цифр это привычное число символов.', 'int lines = 0;\nint chars = 0;\nString line;\nwhile ((line = reader.readLine()) != null) {\n    lines++;\n    chars += line.length();\n}', undefined, ['Файл с строками Ali и Astana → lines = 2.', 'chars = 3 + 6 = 9.', 'Пустая строка увеличивает lines, но добавляет 0 к chars.'])
    ],
    recall: { question: 'Почему вывод результата отбора находится внутри while, а вывод count — после него?', answer: 'Внутри цикла сохраняем каждого подходящего человека. Итоговое количество известно после обработки всего файла.' },
    practice: {
      prompt: 'Создай input.txt в рабочей папке: Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana\nMira;17;Astana. Все строки корректны, возраст — целое число. Запиши в output.txt имя и возраст каждого совершеннолетнего из Astana в формате имя;возраст. В консоль выведи количество найденных. Для пустого файла результат пустой, количество 0. В решении IOException передаётся через throws; обработку ошибок изучаем следующим шагом.',
      hint: 'count создаётся до while; split и parseInt — внутри. out.println и count++ находятся в одном if.',
      explanation: 'Ali и Arman проходят обе проверки. Dana не из Astana, Mira младше 18. try-with-resources закрывает файлы автоматически. Scanner.ioException возвращает сохранённую ошибку чтения или null, если её нет. PrintWriter.checkError проверяет ошибки записи, которые PrintWriter может хранить, не бросая их из println. Проверки в конце передают обнаруженную ошибку через throw вместо ложного сообщения об успехе.',
      expected: 'output.txt:\nAli;19\nArman;18\n\nКонсоль: 2'
    }
  }, {
    title: 'Файл: оқу → бөлу → жазу',
    goal: 'Бір жазбаның файлдан нәтижеге дейінгі жолын түсініп, ішкі блоктардан шатаспау.',
    why: 'Адамдар тізімінен қажетті жазбаларды қолмен көшірмей, бағдарлама өзі таңдап, нәтижені сақтайды. 35-билет мәтін өңдеу тізбегін, 5-билет BufferedReader арқылы жолдар мен таңбаларды санауды сұрайды.',
    terms: [
      term('File', 'Файл жолының сипаттамасы. new File өздігінен мазмұнды оқымайды және дискіде файл жасамайды.'),
      term('Scanner', 'Оқитын құрал: hasNextLine келесі жол барын тексереді, nextLine сол жолды алады.'),
      term('UTF-8', 'Файл байттарын мәтінге және керісінше айналдыру ережесі. Оқу мен жазуда бір кодировканы таңдаймыз.'),
      term('Integer.parseInt', '"19" сияқты мәтінді 19 бүтін санына айналдырады.'),
      term('PrintWriter', 'Мәтін жазады. println жол қосады; бар файлды әдеттегідей ашу оның ескі мазмұнын өшіреді.'),
      term('BufferedReader', 'Мәтінді буфермен оқиды. readLine жолды аяқтау таңбаларынсыз қайтарады, файл соңында null береді.')
    ],
    steps: [
      step('1. Кіріс пен нәтиже файлын ашамыз', 'input.txt салыстырмалы жолы іске қосылған бағдарламаның жұмыс бумасынан есептеледі. try (...) — ресурстармен жұмыс конструкциясы: блоктан шыққанда, қате болса да, оқитын және жазатын құралдарды өзі жабады. StandardCharsets.UTF_8 — дайын кодировка тұрақтысы. IOException енгізу/шығарудағы қатені білдіреді; throws оны түзетпей, шақырған кодқа өткізеді.', 'try (Scanner scan = new Scanner(new File("input.txt"), "UTF-8");\n     PrintWriter out = new PrintWriter("output.txt", StandardCharsets.UTF_8)) {\n    // Oqu men zhazw osynda.\n}'),
      step('2. Бір айналым — бір жазба', 'Кіріс пішімі қарапайым: есім;жас;қала. Өрістер ішінде тырнақша мен бөлгіш жоқ. split(";", -1) соңындағы бос өрістерді де сақтайды. Алдымен жастың мәтінін, кейін санын аламыз. Массив индекстері нөлден басталады.', 'String line = "Ali;19;Astana";\nString[] parts = line.split(";", -1);\nString name = parts[0].trim();\nint age = Integer.parseInt(parts[1].trim());\nString city = parts[2].trim();', undefined, ['parts[0] → Ali: есім.', 'parts[1] → "19"; parseInt → 19 саны.', 'parts[2] → Astana: қала.']),
      step('3. Әр сәйкес адамды цикл ішінде жазамыз', 'Шарт әр жазба үшін жеке тексеріледі. Барлық сәйкес адам сақталуы үшін out.println if ішінде орналасады. Санауыш сол жерде өседі. Оның қорытындысы файл толық оқылғаннан кейін, while сыртында шығарылады.', 'while (scan.hasNextLine()) {\n    String line = scan.nextLine();\n    // line bolikterinen name, age, city alu.\n    if (age >= 18 && city.equals("Astana")) {\n        out.println(name + ";" + age);\n        count++;\n    }\n}'),
      step('4. BufferedReader нұсқасы қалай жұмыс істейді?', 'Files.newBufferedReader мәтіндік файлды Path арқылы ашады; Path мәнін Path.of арқылы алуға болады. readLine кейін null тексеріледі: бұл бос жол емес, файлдың соңы. Әр оқылған жол lines санын өсіреді, ал оның length() мәні chars санына қосылады. readLine жол соңы белгілерін алып тастағандықтан, олар саналмайды. length UTF-16 код бірліктерін санайды: кәдімгі әріп пен цифр үшін бұл үйреншікті таңба саны.', 'int lines = 0;\nint chars = 0;\nString line;\nwhile ((line = reader.readLine()) != null) {\n    lines++;\n    chars += line.length();\n}', undefined, ['Ali және Astana жолдары бар файл → lines = 2.', 'chars = 3 + 6 = 9.', 'Бос жол lines санын өсіреді, бірақ chars мәніне 0 қосады.'])
    ],
    recall: { question: 'Неге таңдалған жазба while ішінде, ал count одан кейін шығарылады?', answer: 'Цикл ішінде әр сәйкес адамды сақтаймыз. Жалпы саны файл толық өңделген соң белгілі болады.' },
    practice: {
      prompt: 'Жұмыс бумасында input.txt жаса: Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana\nMira;17;Astana. Барлық жол дұрыс, жас — бүтін сан. Astana қаласындағы әр кәмелетке толған адамның есімі мен жасын output.txt файлына есім;жас пішімімен жаз. Консольге табылғандар санын шығар. Бос файл үшін нәтиже файлы бос, саны 0. Шешімде IOException throws арқылы беріледі; қателерді өңдеуді келесі бөлімде үйренеміз.',
      hint: 'count while алдында жасалады; split пен parseInt — ішінде. out.println және count++ бір if ішінде тұрады.',
      explanation: 'Ali мен Arman екі шартқа да сәйкес. Dana Astana қаласынан емес, Mira 18 жасқа толмаған. try-with-resources файлдарды өзі жабады. Scanner.ioException сақталған оқу қатесін немесе қате болмаса null қайтарады. PrintWriter.checkError println тікелей лақтырмай, PrintWriter ішінде сақталуы мүмкін жазу қатесін тексереді. Соңғы тексерулер жалған сәттілік хабарын бермей, табылған қатені throw арқылы өткізеді.',
      expected: 'output.txt:\nAli;19\nArman;18\n\nКонсоль: 2'
    }
  }, `import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        int count = 0;
        try (Scanner scan = new Scanner(new File("input.txt"), "UTF-8");
             PrintWriter out = new PrintWriter("output.txt", StandardCharsets.UTF_8)) {
            while (scan.hasNextLine()) {
                String[] parts = scan.nextLine().split(";", -1);
                String name = parts[0].trim();
                int age = Integer.parseInt(parts[1].trim());
                String city = parts[2].trim();
                if (age >= 18 && city.equals("Astana")) {
                    out.println(name + ";" + age);
                    count++;
                }
            }
            if (scan.ioException() != null) {
                throw scan.ioException();
            }
            if (out.checkError()) {
                throw new IOException("Write failed");
            }
        }
        System.out.println(count);
    }
}`, { stdin: '', stdout: '2\n', files: { 'input.txt': 'Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana\nMira;17;Astana\n' }, outputFiles: { 'output.txt': 'Ali;19\nArman;18\n' } });

  add('exceptions', 'exceptions', [23, 31, 35], 25, {
    title: 'Ошибки: поймать, объяснить, продолжить',
    goal: 'Понимать, куда переходит выполнение после ошибки и чем throw отличается от throws.',
    why: 'Неверный ввод не должен оставлять человека без понятного сообщения. Мы учимся объяснять ошибку и продолжать, где это возможно. Билет 23 спрашивает своё исключение, билет 31 — checked исключение для возраста, билет 35 — неверное число, деление на ноль и finally.',
    terms: [
      term('Исключение', 'Сигнал: действие не удалось, например целое число делят на 0. Java останавливает обычный ход этого участка и ищет подходящий catch.'),
      term('try / catch', 'try содержит рискованное действие, catch — реакцию на исключение подходящего типа.'),
      term('finally', 'Блок завершения, выполняемый при обычном выходе из try/catch, в том числе перед return. При аварийном завершении JVM гарантии нет.'),
      term('throw', 'Немедленно бросает конкретный объект исключения.'),
      term('throws', 'В заголовке метода объявляет, какие исключения могут выйти к вызывающему коду. Сам ничего не ловит.'),
      term('Checked / unchecked', 'Checked исключения нужно поймать или объявить в throws. RuntimeException и Error со своими наследниками — unchecked: компилятор этого не требует. Здесь тренируем обычные исключения, а не системные Error.')
    ],
    steps: [
      step('1. После ошибки оставшаяся часть try пропускается', 'Integer.parseInt("abc") бросит NumberFormatException. Целочисленное 10 / zero при zero = 0 бросит ArithmeticException. Это разные причины, поэтому у них отдельные catch. Сначала ставят более конкретный тип, потом общий. Деление double на ноль может дать Infinity, а не это исключение.', 'int zero = 0;\ntry {\n    int answer = 10 / zero;\n    System.out.println(answer);\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero");\n} finally {\n    System.out.println("Done");\n}', 'Cannot divide by zero\nDone', ['В делении возникает ArithmeticException.', 'println(answer) уже не выполняется.', 'Подходящий catch выводит сообщение; затем выполняется finally.']),
      step('2. throw делает, throws предупреждает', 'Метод проверки может сообщить: возраст вне допустимого диапазона. throw new создаёт и бросает ошибку сейчас. IllegalArgumentException — готовое unchecked исключение для неверного аргумента. Его getMessage() возвращает текст, переданный конструктору.', 'static void checkAge(int age) {\n    if (age < 0 || age > 120) {\n        throw new IllegalArgumentException("Age out of range");\n    }\n}'),
      step('3. Создаём собственное checked исключение', 'extends Exception означает наследование от Exception. Наш AgeException не является RuntimeException, поэтому он checked. super(message) передаёт текст родительскому конструктору. Метод validate объявляет throws AgeException, а вызывающий код ловит его отдельным catch.', 'class AgeException extends Exception {\n    AgeException(String message) {\n        super(message);\n    }\n}\n\n// Метод внутри Main:\nstatic void validate(int age) throws AgeException {\n    if (age < 0 || age > 120) {\n        throw new AgeException("Age out of range");\n    }\n}'),
      step('4. Завершение и ресурсы', 'finally подходит для завершающего сообщения, но return внутри finally может подменить результат и скрыть ошибку — так писать не нужно. Файлы проще закрывать через try-with-resources: ресурс в круглых скобках закрывается автоматически. Если ошибка возникла и в теле, и при закрытии, основная ошибка из тела сохраняется, а ошибка закрытия становится suppressed. Для каждой входной строки свой try/catch позволяет продолжить после плохой записи.', 'for (String value : values) {\n    try {\n        // Обработать только value.\n    } catch (NumberFormatException e) {\n        // Сообщить о плохой записи.\n    } finally {\n        System.out.println("Done");\n    }\n}')
    ],
    recall: { question: 'Если метод объявляет throws AgeException, он уже обработал ошибку?', answer: 'Нет. Он разрешает ошибке выйти наружу. Вызывающий код должен обработать checked исключение через catch или тоже объявить throws.' },
    practice: {
      prompt: 'Обработай по очереди строки "25", "-5", "abc". Преврати каждую в int. Метод validate проверяет диапазон 0–120 и при нарушении бросает собственное checked исключение InvalidAgeException. Выводи Valid: возраст, Not a number или текст Age out of range. После каждой попытки выводи «Тексеру аяқталды» через finally. Проверки 25 и -5 соответствуют билету 31, abc добавлена для тренировки неверного формата. Ошибка одной строки не должна мешать следующей.',
      hint: 'try/catch/finally находится внутри for. NumberFormatException ловится отдельно от InvalidAgeException. Сам main не обязан иметь throws, если оба случая обработаны.',
      explanation: 'InvalidAgeException устроен так же, как разобранный AgeException: это наше название подкласса Exception. Для 25 выполняются parseInt, validate и вывод Valid. Для -5 число прочитано, но validate бросает InvalidAgeException. Для abc выполнение сразу переходит в catch NumberFormatException. Во всех трёх попытках затем работает finally.',
      expected: 'Valid: 25\nТексеру аяқталды\nAge out of range\nТексеру аяқталды\nNot a number\nТексеру аяқталды'
    }
  }, {
    title: 'Қателер: ұстау, түсіндіру, жалғастыру',
    goal: 'Қате шыққаннан кейін орындау қайда өтетінін және throw мен throws айырмасын түсіну.',
    why: 'Қате енгізген адам түсінікті хабар алуы керек. Қатені түсіндіріп, мүмкін болса жалғастыруды үйренеміз. 23-билет өз ерекше жағдай класын, 31-билет жасқа арналған checked қатені, 35-билет сан емес мәтін, нөлге бөлу және finally сұрайды.',
    terms: [
      term('Ерекше жағдай', 'Әрекет орындалмағанының белгісі, мысалы бүтін санды 0-ге бөлу. Java осы бөліктің қалыпты орындалуын тоқтатып, сәйкес catch іздейді.'),
      term('try / catch', 'try ішінде қате шығуы мүмкін әрекет, catch ішінде сәйкес типтегі қатеге жауап тұрады.'),
      term('finally', 'try/catch блогынан қалыпты шыққанда, соның ішінде return алдында орындалатын аяқтау блогы. JVM апатты тоқтаса, кепілдік жоқ.'),
      term('throw', 'Нақты ерекше жағдай объектісін дәл қазір лақтырады.'),
      term('throws', 'Әдіс тақырыбында қандай қате шақырған кодқа шығуы мүмкін екенін көрсетеді. Өзі қатені ұстамайды.'),
      term('Checked / unchecked', 'Checked қатені catch арқылы ұстау не throws арқылы жариялау керек. RuntimeException, Error және олардың мұрагерлері unchecked: компилятор мұны талап етпейді. Мұнда жүйелік Error емес, кәдімгі ерекше жағдайларды үйренеміз.')
    ],
    steps: [
      step('1. Қатеден кейін try қалдығы өткізіледі', 'Integer.parseInt("abc") NumberFormatException лақтырады. zero = 0 болғанда бүтін сандық 10 / zero ArithmeticException лақтырады. Себептері бөлек болғандықтан, catch блоктары да бөлек. Алдымен нақтырақ тип, одан кейін жалпы тип жазылады. double санын нөлге бөлу бұл қатенің орнына Infinity беруі мүмкін.', 'int zero = 0;\ntry {\n    int answer = 10 / zero;\n    System.out.println(answer);\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero");\n} finally {\n    System.out.println("Done");\n}', 'Cannot divide by zero\nDone', ['Бөлу кезінде ArithmeticException пайда болады.', 'println(answer) орындалмайды.', 'Сәйкес catch хабар шығарады; одан кейін finally орындалады.']),
      step('2. throw орындайды, throws ескертеді', 'Тексеру әдісі жас рұқсат етілген аралықтан тыс екенін хабарлай алады. throw new қатені дәл қазір жасап, лақтырады. IllegalArgumentException — жарамсыз аргументке арналған дайын unchecked қате. Оның getMessage() әдісі конструкторға берілген мәтінді қайтарады.', 'static void checkAge(int age) {\n    if (age < 0 || age > 120) {\n        throw new IllegalArgumentException("Age out of range");\n    }\n}'),
      step('3. Өз checked қатемізді жасаймыз', 'extends Exception — Exception класынан мұрагерлік алу. Біздің AgeException RuntimeException емес, сондықтан checked болады. super(message) мәтінді ата-ананың конструкторына береді. validate әдісі throws AgeException деп жариялайды, ал шақырушы код оны жеке catch арқылы ұстайды.', 'class AgeException extends Exception {\n    AgeException(String message) {\n        super(message);\n    }\n}\n\n// Main ishindegi adis:\nstatic void validate(int age) throws AgeException {\n    if (age < 0 || age > 120) {\n        throw new AgeException("Age out of range");\n    }\n}'),
      step('4. Аяқтау және ресурстар', 'finally аяқтау хабарын шығаруға ыңғайлы. Бірақ finally ішіндегі return нәтижені ауыстырып, қатені жасыруы мүмкін — бұлай жазбаған дұрыс. Файлдарды try-with-resources арқылы жабу оңай: дөңгелек жақшадағы ресурс автоматты жабылады. Дене мен жабу кезінде қатар қате шықса, денедегі қате негізгі болып қалады, жабу қатесі suppressed болады. Әр кіріс жолының жеке try/catch блогы қате жазбадан кейін жалғастыруға мүмкіндік береді.', 'for (String value : values) {\n    try {\n        // Tek value jazbasyn ondeu.\n    } catch (NumberFormatException e) {\n        // Qate jazba turaly habarlau.\n    } finally {\n        System.out.println("Done");\n    }\n}')
    ],
    recall: { question: 'Әдіс throws AgeException деп жарияласа, қатені өңдеп қойды ма?', answer: 'Жоқ. Ол қатенің сыртқа шығуына рұқсат береді. Шақырған код checked қатені catch арқылы өңдеуі немесе өзі де throws жариялауы керек.' },
    practice: {
      prompt: '"25", "-5", "abc" жолдарын кезекпен өңде. Әрқайсысын int түріне айналдыр. validate әдісі 0–120 аралығын тексеріп, бұзылса, өзіңнің checked InvalidAgeException қатеңді лақтырсын. Valid: жас, Not a number немесе Age out of range мәтінін шығар. Әр әрекеттен кейін finally арқылы «Тексеру аяқталды» шығар. 25 пен -5 тексерулері 31-билетке сәйкес, abc қате пішімді үйрену үшін қосылды. Бір жолдағы қате келесі жолға кедергі жасамауы керек.',
      hint: 'try/catch/finally for ішінде тұрады. NumberFormatException мен InvalidAgeException бөлек ұсталады. Екі жағдай да өңделсе, main үшін throws міндетті емес.',
      explanation: 'InvalidAgeException қарастырылған AgeException сияқты жасалады: бұл Exception мұрагеріне өзіміз берген атау. 25 үшін parseInt, validate және Valid шығару орындалады. -5 саны оқылады, бірақ validate InvalidAgeException лақтырады. abc үшін орындау бірден catch NumberFormatException блогына өтеді. Үш әрекеттің әрқайсысынан кейін finally орындалады.',
      expected: 'Valid: 25\nТексеру аяқталды\nAge out of range\nТексеру аяқталды\nNot a number\nТексеру аяқталды'
    }
  }, `class InvalidAgeException extends Exception {
    InvalidAgeException(String message) {
        super(message);
    }
}

public class Main {
    static void validate(int age) throws InvalidAgeException {
        if (age < 0 || age > 120) {
            throw new InvalidAgeException("Age out of range");
        }
    }

    public static void main(String[] args) {
        String[] values = {"25", "-5", "abc"};
        for (String value : values) {
            try {
                int age = Integer.parseInt(value);
                validate(age);
                System.out.println("Valid: " + age);
            } catch (NumberFormatException e) {
                System.out.println("Not a number");
            } catch (InvalidAgeException e) {
                System.out.println(e.getMessage());
            } finally {
                System.out.println("Тексеру аяқталды");
            }
        }
    }
}`, { stdin: '', stdout: 'Valid: 25\nТексеру аяқталды\nAge out of range\nТексеру аяқталды\nNot a number\nТексеру аяқталды\n', files: {}, outputFiles: {} });

  add('oop', 'oop', [8, 13], 25, {
    title: 'ООП: общий тип, разные реализации',
    goal: 'Объяснить класс, объект и полиморфизм на фигурах, затем написать Shape, Circle и Rectangle.',
    why: 'Формулы у фигур разные, а задача общая: получить площадь. Общий тип позволяет обработать их одним циклом. Билет 8 сравнивает интерфейс и абстрактный класс; билет 13 требует три фигуры и вызов area для каждой.',
    terms: [
      term('Класс и объект', 'Класс описывает данные и действия. new создаёт конкретный объект этого класса.'),
      term('Поле и конструктор', 'Поле хранит данные объекта. Конструктор получает начальные значения при new; у него нет возвращаемого типа.'),
      term('abstract', 'Абстрактный класс нельзя создать напрямую. Абстрактный метод объявляет действие без тела.'),
      term('interface', 'Контракт: какие действия объект должен предоставлять. Один класс может реализовать несколько интерфейсов.'),
      term('extends / implements', 'extends задаёт наследование класса, implements — реализацию интерфейса. Класс наследует только один класс.'),
      term('Полиморфизм и @Override', 'Через общий тип вызывается реализация метода конкретного объекта. @Override просит компилятор проверить переопределение.')
    ],
    steps: [
      step('1. У каждой фигуры свои данные', 'Circle хранит radius. private закрывает прямой доступ к полю снаружи класса. Конструктор Circle(double radius) принимает размер; this.radius — поле текущего объекта, radius справа — параметр. Мы предполагаем положительные размеры.', 'class Circle {\n    private final double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n}'),
      step('2. Shape обещает метод area', 'Shape задаёт общий тип для фигур. abstract double area(); означает: метод вернёт double, но конкретную формулу даст наследник. У Circle это πr²; Math.PI — готовое приближение числа π. У Rectangle — width * height.', 'abstract class Shape {\n    abstract double area();\n}\n\n// В классе Circle extends Shape:\n@Override\ndouble area() {\n    return Math.PI * radius * radius;\n}'),
      step('3. Когда интерфейс, когда абстрактный класс', 'Абстрактный класс может хранить состояние экземпляра, иметь конструктор, готовые и абстрактные методы; он удобен для родственных объектов с общей основой. Интерфейс удобен для общей способности разных классов. У него нет конструктора и полей состояния экземпляра; его поля — константы. Интерфейс может содержать default и static методы с реализацией, поэтому правило «в интерфейсе вообще нет кода» неверно. Метод интерфейса без тела по умолчанию public abstract.', 'interface Drawable {\n    void draw();\n}\n\n// Класс может одновременно:\n// extends Shape implements Drawable'),
      step('4. Один цикл вызывает разные формулы', 'Массив Shape[] хранит ссылки на объекты наследников. Переменная shape имеет общий тип Shape, но вызов area выбирает метод фактического объекта. Не нужны отдельные if для названия класса. final у поля запрещает повторное присваивание после инициализации; это не делает все объекты автоматически неизменяемыми.', 'for (Shape shape : shapes) {\n    System.out.println(shape.area());\n}', undefined, ['Объект Circle → выполняется формула круга.', 'Объект Rectangle → выполняется формула прямоугольника.', 'Текст вызова shape.area() один и тот же.'])
    ],
    recall: { question: 'Если переменная имеет тип Shape, откуда Java знает, какую area вызвать?', answer: 'Для переопределённых методов экземпляра выбирается реализация фактического объекта во время выполнения: Circle или Rectangle.' },
    practice: {
      prompt: 'Создай абстрактный Shape с abstract double area(). Реализуй Circle с радиусом и Rectangle с шириной и высотой. В main создай Shape[] из Circle(1), Rectangle(3, 4), Rectangle(2, 5). Одним циклом выведи площади. Для круга используй Math.PI. Округлять не нужно.',
      hint: 'Формулы находятся в переопределённых методах area. main создаёт объекты и вызывает общий метод, а не вычисляет каждую площадь сам.',
      explanation: 'Конструкторы сохраняют размеры в полях. extends Shape даёт общий тип. Когда цикл доходит до конкретной фигуры, Java вызывает её area. Поэтому добавление ещё одной разновидности Shape не требует менять цикл.',
      expected: '3.141592653589793\n12.0\n10.0'
    }
  }, {
    title: 'ООП: ортақ тип, әртүрлі іске асыру',
    goal: 'Фигуралар арқылы класс, объект және полиморфизмді түсіндіріп, Shape, Circle, Rectangle жазу.',
    why: 'Фигура формулалары әртүрлі, ал міндет ортақ: ауданын алу. Ортақ тип оларды бір циклмен өңдеуге көмектеседі. 8-билет интерфейс пен абстракт класты салыстырады; 13-билетте үш фигура жасап, әрқайсысының area әдісін шақыру керек.',
    terms: [
      term('Класс және объект', 'Класс деректер мен әрекеттерді сипаттайды. new сол кластың нақты объектісін жасайды.'),
      term('Өріс және конструктор', 'Өріс объект дерегін сақтайды. Конструктор new кезінде бастапқы мәндерді алады; оның қайтаратын типі жоқ.'),
      term('abstract', 'Абстракт класты тікелей жасауға болмайды. Абстракт әдіс әрекетті денесіз жариялайды.'),
      term('interface', 'Объект қандай әрекеттер ұсынуы керек екенін көрсететін келісім. Бір класс бірнеше интерфейсті іске асыра алады.'),
      term('extends / implements', 'extends кластан мұрагерлік алуды, implements интерфейсті іске асыруды көрсетеді. Класс тек бір кластан мұрагерлік алады.'),
      term('Полиморфизм және @Override', 'Ортақ тип арқылы нақты объектінің әдісі шақырылады. @Override компилятордан әдістің дұрыс қайта анықталғанын тексеруді сұрайды.')
    ],
    steps: [
      step('1. Әр фигураның өз дерегі бар', 'Circle radius сақтайды. private өріске класс сыртынан тікелей қол жеткізуді жабады. Circle(double radius) конструкторы өлшемді алады; this.radius — қазіргі объект өрісі, оң жақтағы radius — параметр. Өлшемдер оң деп есептейміз.', 'class Circle {\n    private final double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n}'),
      step('2. Shape area әдісін талап етеді', 'Shape фигураларға ортақ тип береді. abstract double area(); жазбасы әдіс double қайтаратынын, ал нақты формуланы мұрагер беретінін білдіреді. Circle үшін πr²; Math.PI — π санының дайын жуық мәні. Rectangle үшін width * height.', 'abstract class Shape {\n    abstract double area();\n}\n\n// Circle extends Shape ishinde:\n@Override\ndouble area() {\n    return Math.PI * radius * radius;\n}'),
      step('3. Қашан интерфейс, қашан абстракт класс?', 'Абстракт класс объект күйін сақтап, конструктор, дайын және абстракт әдістер қамти алады; ол ортақ негізі бар туыстас объектілерге ыңғайлы. Интерфейс әртүрлі кластың ортақ қабілетіне ыңғайлы. Онда конструктор мен экземпляр күйінің өрістері жоқ; өрістері тұрақты болады. Интерфейс іске асырылған default және static әдістерді қамти алады, сондықтан «интерфейсте мүлде код жоқ» деу дұрыс емес. Денесіз интерфейс әдісі әдепкіде public abstract болады.', 'interface Drawable {\n    void draw();\n}\n\n// Klass bir waqytta:\n// extends Shape implements Drawable'),
      step('4. Бір цикл әртүрлі формуланы шақырады', 'Shape[] массиві мұрагер объектілерге сілтемелерді сақтайды. shape айнымалысының типі ортақ Shape, бірақ area шақыруы нақты объект әдісін таңдайды. Класс атына арналған жеке if қажет емес. Өрістегі final бастапқы мән берілгеннен кейін қайта меншіктеуге тыйым салады; бұл барлық объектіні автоматты түрде өзгермейтін етпейді.', 'for (Shape shape : shapes) {\n    System.out.println(shape.area());\n}', undefined, ['Circle объектісі → шеңбер ауданының формуласы орындалады.', 'Rectangle объектісі → тіктөртбұрыш формуласы орындалады.', 'shape.area() шақыруының мәтіні өзгермейді.'])
    ],
    recall: { question: 'Айнымалы типі Shape болса, Java қай area әдісін шақыратынын қайдан біледі?', answer: 'Қайта анықталған экземпляр әдісі үшін орындау кезінде нақты объектінің іске асыруы таңдалады: Circle немесе Rectangle.' },
    practice: {
      prompt: 'abstract double area() әдісі бар абстракт Shape жаса. Радиусы бар Circle және ені мен биіктігі бар Rectangle іске асыр. main ішінде Circle(1), Rectangle(3, 4), Rectangle(2, 5) объектілерінен Shape[] жаса. Бір циклмен аудандарын шығар. Шеңбер үшін Math.PI қолдан. Дөңгелектеу қажет емес.',
      hint: 'Формулалар қайта анықталған area әдістерінде орналасады. main объектілерді жасап, ортақ әдісті шақырады; әр ауданды өзі есептемейді.',
      explanation: 'Конструкторлар өлшемдерді өрістерге сақтайды. extends Shape ортақ тип береді. Цикл нақты фигураға келгенде, Java оның area әдісін шақырады. Сондықтан Shape жаңа түрін қосқанда циклді өзгерту қажет емес.',
      expected: '3.141592653589793\n12.0\n10.0'
    }
  }, `abstract class Shape {
    abstract double area();
}

class Circle extends Shape {
    private final double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
    }
}

class Rectangle extends Shape {
    private final double width;
    private final double height;

    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    double area() {
        return width * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Circle(1), new Rectangle(3, 4), new Rectangle(2, 5)};
        for (Shape shape : shapes) {
            System.out.println(shape.area());
        }
    }
}`, { stdin: '', stdout: '3.141592653589793\n12.0\n10.0\n', files: {}, outputFiles: {} });

  add('lambdas', 'oop', [5, 23, 36], 25, {
    title: 'Лямбда: передать небольшое действие',
    goal: 'Связать интерфейс, анонимный класс и лямбду, а также понять effectively final.',
    why: 'Иногда программе нужно передать маленькое действие: как приветствовать человека или вычислить результат. Лямбда помогает записать его коротко. Билет 23 содержит Greeting, билет 5 — доступ к локальным переменным. В билете 36 видны Calculator и calculate; остальная часть закрыта, поэтому сложение здесь — учебный пример.',
    terms: [
      term('Функциональный интерфейс', 'Интерфейс с одним абстрактным методом; его действие можно задать лямбдой.'),
      term('@FunctionalInterface', 'Аннотация, которая просит компилятор проверить правило одного абстрактного метода.'),
      term('Анонимный класс', 'Класс без собственного имени, объявленный прямо при создании объекта.'),
      term('Локальный класс', 'Именованный класс, объявленный внутри метода или другого блока.'),
      term('Лямбда', 'Краткая запись реализации действия: параметры слева от ->, результат или тело справа.'),
      term('effectively final', 'Локальная переменная не объявлена final, но после присваивания не меняется. Такую переменную можно захватить в лямбду или внутренний класс.')
    ],
    steps: [
      step('1. Сначала объявляем, какое действие нужно', 'Greeting требует принять String name и вернуть String. Это один абстрактный метод. @FunctionalInterface не создаёт реализацию; она только проверяет контракт при компиляции. Названия name и greet нужны для понятности, а типы определяют допустимые значения.', '@FunctionalInterface\ninterface Greeting {\n    String greet(String name);\n}'),
      step('2. Анонимный класс подробно записывает реализацию', 'new Greeting() { ... } создаёт объект анонимного класса, реализующего Greeting, а не экземпляр самого интерфейса. greet должен быть public, потому что метод интерфейса public. Точка с запятой после закрывающей скобки завершает присваивание переменной.', 'Greeting first = new Greeting() {\n    @Override\n    public String greet(String name) {\n        return "Hello, " + name;\n    }\n};'),
      step('3. Лямбда сокращает то же действие', 'Компилятор берёт тип параметра и результата из Greeting. При одном выражении return и фигурные скобки можно опустить. Для двух параметров нужны круглые скобки. Лямбда не равна анонимному классу во всех деталях: например, this внутри лямбды относится к внешнему экземпляру, а в анонимном классе — к нему самому.', 'Greeting second = name -> "Hello, " + name;\nSystem.out.println(second.greet("Айдос"));', 'Hello, Айдос'),
      step('4. Внешнюю локальную переменную нельзя переназначать', 'prefix захватывается из метода и остаётся effectively final. Если добавить prefix = "Hi, ", код с захватом перестанет компилироваться. То же правило действует для локального класса. Ограничение относится к самой локальной переменной: объект по final-ссылке не обязательно неизменяемый. Этот пример пишется внутри метода.', 'String prefix = "Hello, ";\nclass LocalGreeting implements Greeting {\n    public String greet(String name) {\n        return prefix + name;\n    }\n}\nGreeting local = new LocalGreeting();\nGreeting shortForm = name -> prefix + name;')
    ],
    recall: { question: 'Что сломается, если после создания лямбды выполнить prefix = "Hi, "?', answer: 'prefix перестанет быть effectively final. Захват такой локальной переменной запрещён, и компилятор выдаст ошибку.' },
    practice: {
      prompt: 'Создай Greeting со String greet(String name). Реализуй его анонимным классом и лямбдой. Оба варианта должны использовать локальный prefix = "Hello, " и поприветствовать «Айдос». Затем создай @FunctionalInterface Calculator с int calculate(int a, int b), задай сложение лямбдой и выведи результат для 7 и 5. Последняя операция — наша тренировка по видимой сигнатуре, а не восстановленная скрытая часть билета 36.',
      hint: 'Для Greeting: name -> prefix + name. Для Calculator у лямбды два параметра, поэтому нужны (a, b). Вызывай методы через переменные интерфейсного типа.',
      explanation: 'Обе реализации Greeting выполняют один контракт, но записаны по-разному. prefix не переназначается, поэтому его захват разрешён. Calculator использует другую сигнатуру: принимает два int и возвращает int.',
      expected: 'Hello, Айдос\nHello, Айдос\n12'
    }
  }, {
    title: 'Лямбда: шағын әрекетті беру',
    goal: 'Интерфейс, анонимді класс және лямбда байланысын, effectively final мағынасын түсіну.',
    why: 'Кейде бағдарламаға шағын әрекет беру керек: адаммен қалай амандасу немесе нәтижені қалай есептеу. Лямбда оны қысқа жазуға көмектеседі. 23-билетте Greeting, 5-билетте локалды айнымалыға қол жеткізу бар. 36-билетте Calculator және calculate ғана анық көрінеді; қалған бөлігі жабық, сондықтан қосу — оқу мысалы.',
    terms: [
      term('Функционалдық интерфейс', 'Бір абстракт әдісі бар интерфейс; оның әрекетін лямбдамен беруге болады.'),
      term('@FunctionalInterface', 'Компилятордан бір абстракт әдіс ережесін тексеруді сұрайтын аннотация.'),
      term('Анонимді класс', 'Объект жасалған жерде жарияланатын, жеке аты жоқ класс.'),
      term('Локалды класс', 'Әдістің немесе басқа блоктың ішінде жарияланған атаулы класс.'),
      term('Лямбда', 'Әрекеттің қысқа іске асырылуы: -> сол жағында параметрлер, оң жағында нәтиже немесе дене.'),
      term('effectively final', 'Айнымалы final деп жарияланбағанымен, мәні берілгеннен кейін өзгермейді. Оны лямбда не ішкі класс пайдалана алады.')
    ],
    steps: [
      step('1. Алдымен қажетті әрекетті жариялаймыз', 'Greeting String name қабылдап, String қайтаруды талап етеді. Бұл — бір абстракт әдіс. @FunctionalInterface іске асыруды жасамайды; тек компиляция кезінде келісімді тексереді. name және greet атаулары түсініктілік үшін, ал типтер жарамды мәндерді анықтайды.', '@FunctionalInterface\ninterface Greeting {\n    String greet(String name);\n}'),
      step('2. Анонимді класс іске асыруды толық жазады', 'new Greeting() { ... } интерфейстің өзін емес, Greeting іске асыратын анонимді класс объектісін жасайды. greet public болуы керек, себебі интерфейс әдісі public. Жабылатын жақшадан кейінгі нүктелі үтір айнымалыға меншіктеуді аяқтайды.', 'Greeting first = new Greeting() {\n    @Override\n    public String greet(String name) {\n        return "Hello, " + name;\n    }\n};'),
      step('3. Лямбда сол әрекетті қысқартады', 'Компилятор параметр мен нәтиже типін Greeting ішінен алады. Бір өрнек болса, return мен фигуралы жақшаларды жазбауға болады. Екі параметрге дөңгелек жақша қажет. Лямбда барлық жағынан анонимді класқа тең емес: мысалы, лямбда ішіндегі this сыртқы экземплярға, ал анонимді класта өзіне қатысты.', 'Greeting second = name -> "Hello, " + name;\nSystem.out.println(second.greet("Айдос"));', 'Hello, Айдос'),
      step('4. Сыртқы локалды айнымалыны қайта меншіктеуге болмайды', 'prefix әдістен алынып, effectively final болып қалады. Егер prefix = "Hi, " қоссақ, оны пайдаланатын код компиляцияланбайды. Локалды класс үшін де ереже осындай. Шектеу локалды айнымалының өзіне қатысты: final-сілтемедегі объект міндетті түрде өзгермейтін емес. Бұл мысал әдіс ішінде жазылады.', 'String prefix = "Hello, ";\nclass LocalGreeting implements Greeting {\n    public String greet(String name) {\n        return prefix + name;\n    }\n}\nGreeting local = new LocalGreeting();\nGreeting shortForm = name -> prefix + name;')
    ],
    recall: { question: 'Лямбданы жасағаннан кейін prefix = "Hi, " жазсақ, не бұзылады?', answer: 'prefix effectively final болудан қалады. Мұндай локалды айнымалыны сырттан пайдалану тыйым салынған, сондықтан компилятор қате береді.' },
    practice: {
      prompt: 'String greet(String name) әдісі бар Greeting жаса. Оны анонимді класпен және лямбдамен іске асыр. Екеуі де локалды prefix = "Hello, " айнымалысын пайдаланып, «Айдос»-пен амандассын. Содан кейін int calculate(int a, int b) әдісі бар @FunctionalInterface Calculator жаса, қосу әрекетін лямбдамен беріп, 7 мен 5 нәтижесін шығар. Соңғы әрекет — көрінетін сигнатура бойынша жаттығу, 36-билеттің жабық бөлігін қалпына келтіру емес.',
      hint: 'Greeting үшін: name -> prefix + name. Calculator лямбдасында екі параметр бар, сондықтан (a, b) қажет. Әдістерді интерфейс типіндегі айнымалылар арқылы шақыр.',
      explanation: 'Greeting екі іске асырылуы бір келісімді орындайды, бірақ жазылуы бөлек. prefix қайта меншіктелмейді, сондықтан оны пайдалануға рұқсат. Calculator сигнатурасы басқа: екі int қабылдап, int қайтарады.',
      expected: 'Hello, Айдос\nHello, Айдос\n12'
    }
  }, `@FunctionalInterface
interface Greeting {
    String greet(String name);
}

@FunctionalInterface
interface Calculator {
    int calculate(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        String prefix = "Hello, ";
        Greeting first = new Greeting() {
            @Override
            public String greet(String name) {
                return prefix + name;
            }
        };
        Greeting second = name -> prefix + name;
        Calculator sum = (a, b) -> a + b;
        System.out.println(first.greet("Айдос"));
        System.out.println(second.greet("Айдос"));
        System.out.println(sum.calculate(7, 5));
    }
}`, { stdin: '', stdout: 'Hello, Айдос\nHello, Айдос\n12\n', files: {}, outputFiles: {} });

  add('collections', 'collections', [5, 32, 36], 30, {
    title: 'Коллекции, сортировка и поиск',
    goal: 'Выбрать подходящий контейнер и объяснить каждый шаг бинарного поиска.',
    why: 'Список оценок, уникальные города и соответствие имени баллу требуют разных способов хранения. После упорядочивания данных можно быстрее искать. Видимая часть билета 36 спрашивает иерархию коллекций, билет 5 — сортировки, билет 32 — бинарный поиск числа 23.',
    terms: [
      term('Iterable', 'Позволяет последовательно обходить элементы, например циклом for-each.'),
      term('Collection', 'Общий интерфейс коллекций элементов, наследующий Iterable. От него идут List, Set, Queue.'),
      term('List', 'Последовательность с индексами. Повторы разрешены. Пример реализации — ArrayList.'),
      term('Set', 'Множество без одинаковых элементов. Порядок зависит от реализации: HashSet его не гарантирует.'),
      term('Queue', 'Очередь для обработки элементов. Правило порядка зависит от реализации; обычная очередь работает FIFO — первый вошёл, первый вышел.'),
      term('Map', 'Пары ключ → значение, например имя → балл. Map входит в Collections Framework, но не наследует Collection.')
    ],
    steps: [
      step('1. Иерархия помогает выбрать смысл', 'List берём, когда важны позиции и повторы; Set — когда нужны уникальные элементы; Queue — когда важен порядок обработки. Map хранит соответствие ключу. ArrayList<String> — список строк: String внутри угловых скобок задаёт допустимый тип. add добавляет элемент, get(0) получает первый.', 'Iterable\n  Collection\n    List\n    Set\n    Queue\n\nMap — отдельная ветка, не под Collection.'),
      step('2. Сортировки различаются способом и затратами', 'Пузырьковая сравнивает соседей и меняет их местами; обычно O(n²), а с флагом отсутствия обменов лучший случай O(n). Выбором ищет минимум оставшейся части и ставит его на очередное место: O(n²) сравнений даже для отсортированных данных. Слиянием делит массив, сортирует половины и сливает: O(n log n), обычно требует O(n) дополнительной памяти. O описывает рост работы при увеличении n, а не точное время в секундах. Collections.sort сортирует список стабильно: равные элементы сохраняют взаимный порядок. В стандартном ArrayList JDK 17 используется TimSort, адаптивный вариант сортировки слиянием; конкретный алгоритм не является общим обещанием API.', undefined, undefined, ['[3, 1, 2], пузырьковая: 3 и 1 меняются → [1, 3, 2].', 'Затем 3 и 2 меняются → [1, 2, 3].', 'Для больших n алгоритм O(n log n) обычно растёт медленнее O(n²).']),
      step('3. Бинарный поиск работает по отсортированным данным', 'low и high — включённые границы оставшегося участка, mid — середина. Если середина меньше искомого, ищем справа; если больше — слева. Каждый раз часть кандидатов отбрасывается. Для массива нужно O(log n) сравнений. Arrays — класс готовых операций над массивами; Arrays.binarySearch выполняет такой поиск. При успехе возвращает индекс, при отсутствии — отрицательное число -(позиция вставки)-1, не обязательно -1. Массив должен быть отсортирован.', 'int mid = low + (high - low) / 2;\nif (a[mid] < target) {\n    low = mid + 1;\n} else if (a[mid] > target) {\n    high = mid - 1;\n} else {\n    // Найдено: индекс mid.\n}'),
      step('4. Прослеживаем поиск 23', 'Для массива {2,5,8,12,16,23,38,56,72,91} начинаем с индексов 0 и 9. Средний индекс вычисляем целочисленным делением. +1 и -1 убирают уже проверенный элемент, иначе поиск может застрять. Индекс ответа — 5, хотя элемент по счёту шестой.', undefined, undefined, ['low=0, high=9, mid=4: a[4]=16 < 23 → low=5.', 'low=5, high=9, mid=7: a[7]=56 > 23 → high=6.', 'low=5, high=6, mid=5: a[5]=23 → ответ 5.'])
    ],
    recall: { question: 'Почему нельзя запускать binarySearch на произвольно перемешанном массиве?', answer: 'Алгоритм решает, какую половину отбросить, по порядку значений. Без сортировки этот вывод неверен, и результат поиска не определён контрактом.' },
    practice: {
      prompt: 'Дан отсортированный int[] a = {2,5,8,12,16,23,38,56,72,91}. Найди 23 своим бинарным поиском. Перед каждой проверкой середины печатай low, high, mid в формате low=0 high=9 mid=4. После цикла выведи найденный индекс или -1, затем результат Arrays.binarySearch(a, 23). Не используй готовый поиск вместо своего цикла.',
      hint: 'Начальные границы 0 и a.length - 1, условие цикла low <= high. Переменная found начинается с -1 и обновляется только при совпадении.',
      explanation: 'Три проверки дают индексы 4, 7 и 5. Собственный цикл завершает break при совпадении. Готовый поиск нужен только для сверки ответа. При отсутствии значения собственный found останется -1, а библиотека может вернуть другое отрицательное число.',
      expected: 'low=0 high=9 mid=4\nlow=5 high=9 mid=7\nlow=5 high=6 mid=5\n5\n5'
    }
  }, {
    title: 'Коллекциялар, сұрыптау және іздеу',
    goal: 'Дұрыс контейнерді таңдап, бинарлық іздеудің әр қадамын түсіндіру.',
    why: 'Бағалар тізімі, бірегей қалалар және есімге сәйкес балл әртүрлі сақтауды қажет етеді. Деректі реттегеннен кейін тезірек іздеуге болады. 36-билеттің көрінетін бөлігі коллекциялар иерархиясын, 5-билет сұрыптауларды, 32-билет 23 санын бинарлық іздеуді сұрайды.',
    terms: [
      term('Iterable', 'Элементтерді ретімен, мысалы for-each циклімен өтуге мүмкіндік береді.'),
      term('Collection', 'Iterable мұрагері болатын элементтер коллекциясының ортақ интерфейсі. Одан List, Set, Queue тарайды.'),
      term('List', 'Индекстері бар тізбек. Қайталануға болады. Іске асыру мысалы — ArrayList.'),
      term('Set', 'Бірдей элементтері жоқ жиын. Реті іске асыруға тәуелді: HashSet оған кепілдік бермейді.'),
      term('Queue', 'Элементтерді өңдеу кезегі. Рет ережесі іске асыруға тәуелді; кәдімгі кезек FIFO бойынша жұмыс істейді: бірінші кірген бірінші шығады.'),
      term('Map', 'Кілт → мән жұптары, мысалы есім → балл. Map Collections Framework құрамына кіреді, бірақ Collection мұрагері емес.')
    ],
    steps: [
      step('1. Иерархия мағынасына қарай таңдауға көмектеседі', 'Позициялар мен қайталану маңызды болса List, бірегей элементтер керек болса Set, өңдеу кезегі керек болса Queue аламыз. Map кілтке сәйкес мән сақтайды. ArrayList<String> — жолдар тізімі: бұрыштық жақшадағы String рұқсат етілген типті береді. add элемент қосады, get(0) біріншісін алады.', 'Iterable\n  Collection\n    List\n    Set\n    Queue\n\nMap — Collection astynda emes, bolek tarmaq.'),
      step('2. Сұрыптаулар тәсілі мен жұмыс көлемімен ерекшеленеді', 'Көпіршікті сұрыптау көршілерді салыстырып, орындарын ауыстырады; әдетте O(n²), ал алмасу болмағанын тексеретін жалаушамен ең жақсы жағдай O(n). Таңдау арқылы сұрыптау қалған бөліктің минимумын тауып, келесі орынға қояды: сұрыпталған деректің өзінде O(n²) салыстыру. Біріктіру арқылы сұрыптау массивті бөліп, жартысын сұрыптап біріктіреді: O(n log n), әдетте O(n) қосымша жад керек. O секундтағы нақты уақытты емес, n өскендегі жұмыс өсуін сипаттайды. Collections.sort тұрақты сұрыптайды: тең элементтердің өзара реті сақталады. JDK 17 стандартты ArrayList ішінде біріктіру сұрыптауының бейімделетін түрі TimSort қолданылады; нақты алгоритм API жалпы кепілдігі емес.', undefined, undefined, ['[3, 1, 2], көпіршікті тәсіл: 3 пен 1 ауысады → [1, 3, 2].', 'Кейін 3 пен 2 ауысады → [1, 2, 3].', 'n үлкен болғанда O(n log n) өсуі әдетте O(n²) өсуінен баяу.']),
      step('3. Бинарлық іздеу сұрыпталған дерекпен жұмыс істейді', 'low пен high — қалған бөліктің қоса алынатын шекаралары, mid — ортасы. Ортадағы мән ізделетіннен кіші болса, оң жақты; үлкен болса, сол жақты қараймыз. Әр жолы кандидаттардың бір бөлігі алынып тасталады. Массив үшін O(log n) салыстыру керек. Arrays — массивтерге дайын операциялар класы; Arrays.binarySearch осындай іздеу орындайды. Табылса индекс, табылмаса -(кірістіру орны)-1 теріс санын қайтарады, міндетті түрде -1 емес. Массив сұрыпталған болуы керек.', 'int mid = low + (high - low) / 2;\nif (a[mid] < target) {\n    low = mid + 1;\n} else if (a[mid] > target) {\n    high = mid - 1;\n} else {\n    // Tabyldy: mid indeksi.\n}'),
      step('4. 23 санын іздеу жолын қараймыз', '{2,5,8,12,16,23,38,56,72,91} массиві үшін 0 және 9 индекстерінен бастаймыз. Орта индекс бүтін сандық бөлумен есептеледі. +1 және -1 тексерілген элементті алып тастайды, әйтпесе іздеу тұрып қалуы мүмкін. Жауап индексі 5, ал ретімен санағанда элемент алтыншы.', undefined, undefined, ['low=0, high=9, mid=4: a[4]=16 < 23 → low=5.', 'low=5, high=9, mid=7: a[7]=56 > 23 → high=6.', 'low=5, high=6, mid=5: a[5]=23 → жауап 5.'])
    ],
    recall: { question: 'Неге binarySearch әдісін араласып жатқан массивке қолдануға болмайды?', answer: 'Алгоритм қай жартыны алып тастау керегін мәндердің ретімен шешеді. Сұрыптаусыз бұл шешім қате, сондықтан іздеу нәтижесі келісім бойынша анықталмаған.' },
    practice: {
      prompt: 'Сұрыпталған int[] a = {2,5,8,12,16,23,38,56,72,91} берілген. 23 санын өз бинарлық іздеуіңмен тап. Ортаны әр тексеру алдында low, high, mid мәндерін low=0 high=9 mid=4 пішімімен шығар. Циклден кейін табылған индексті не -1, одан кейін Arrays.binarySearch(a, 23) нәтижесін шығар. Өз цикліңнің орнына дайын іздеуді қолданба.',
      hint: 'Бастапқы шекаралар 0 және a.length - 1, цикл шарты low <= high. found айнымалысы -1-ден басталып, тек сәйкес мән табылғанда жаңарады.',
      explanation: 'Үш тексеру 4, 7 және 5 индекстерін береді. Өз циклің сәйкес мәнді тапқанда break арқылы аяқталады. Дайын іздеу тек жауапты салыстыру үшін. Мән жоқ болса, өз found мәнің -1 болып қалады, ал кітапхана басқа теріс сан қайтаруы мүмкін.',
      expected: 'low=0 high=9 mid=4\nlow=5 high=9 mid=7\nlow=5 high=6 mid=5\n5\n5'
    }
  }, `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        int target = 23;
        int low = 0;
        int high = a.length - 1;
        int found = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            System.out.println("low=" + low + " high=" + high + " mid=" + mid);
            if (a[mid] < target) {
                low = mid + 1;
            } else if (a[mid] > target) {
                high = mid - 1;
            } else {
                found = mid;
                break;
            }
        }
        System.out.println(found);
        System.out.println(Arrays.binarySearch(a, target));
    }
}`, { stdin: '', stdout: 'low=0 high=9 mid=4\nlow=5 high=9 mid=7\nlow=5 high=6 mid=5\n5\n5\n', files: {}, outputFiles: {} });

  add('advanced-files', 'files', [31, 32, 33], 30, {
    title: 'Пути, потоки и сохранение объекта',
    goal: 'Различать путь к файлу, передачу данных и сохранение полей объекта.',
    why: 'Программе бывает нужно сохранить не только строку, но и состояние объекта для следующего запуска. Билеты 31–33 спрашивают потоки вывода, Path/Files и сериализацию.',
    terms: [
      term('File и Path', 'Описывают местоположение файла или папки. Само описание пути не открывает и не создаёт файл.'),
      term('Paths и Files', 'Paths помогает получить Path. Files выполняет действия с файлами: прочитать, записать, проверить существование.'),
      term('Поток ввода/вывода', 'Последовательная передача данных в программу или из неё. Это не Stream API для обработки коллекций.'),
      term('Serializable', 'Метка для класса: его объекты разрешено сохранять стандартным механизмом сериализации Java. Методов у этого интерфейса нет.'),
      term('transient', 'Поле пропускается при обычной сериализации. После восстановления оно получает значение по умолчанию, например null или 0.'),
      term('serialVersionUID', 'Номер версии сериализуемого класса для проверки совместимости при чтении. Это не уникальный номер каждого объекта.')
    ],
    steps: [
      step('1. Путь — адрес, Files — действие', 'Path относится к java.nio.file, File — к более старому java.io. Paths.get("data.txt") и Path.of("data.txt") получают путь; Files.readString читает текст целиком, Files.writeString записывает текст. Для большого файла удобнее построчный BufferedReader. File.toPath переводит старое описание пути в Path. UTF-8 задаётся явно через StandardCharsets.UTF_8. Эти операции могут бросить IOException: файл отсутствует, нет доступа или произошёл сбой.', 'Path path = Paths.get("data.txt");\nFiles.writeString(path, "Java", StandardCharsets.UTF_8);\nString text = Files.readString(path, StandardCharsets.UTF_8);\nSystem.out.println(text);', 'Java'),
      step('2. Кто читает байты, а кто печатает текст', 'InputStream и OutputStream передают байты; Reader и Writer работают с текстовыми символами. PrintWriter ориентирован на текстовый вывод, PrintStream является байтовым потоком с удобными print/println для текста. Оба умеют форматировать вывод и могут хранить ошибку для проверки checkError. System.in — стандартный вход (InputStream), System.out — обычный вывод (PrintStream), System.err — отдельный поток сообщений об ошибках (тоже PrintStream). Обычно они подключены к терминалу, но их можно перенаправить. out и err не являются файлами с такими именами.', 'System.out.println("Result: 25");\nSystem.err.println("Cannot read file");', undefined, ['System.out отправляет результат в обычный выход.', 'System.err отправляет сообщение в канал ошибок.', 'Оба сообщения могут быть видны в одном терминале; это разные каналы.']),
      step('3. Сериализация сохраняет поля', 'Сериализация превращает состояние объекта в байты, чтобы сохранить его и потом восстановить. implements Serializable включает стандартный механизм. ObjectOutputStream записывает объект методом writeObject, ObjectInputStream читает методом readObject. transient password не записывается, а static поля не являются состоянием отдельного объекта. serialVersionUID объявляют private static final long. Совпадение UID нужно для совместимости, но само по себе не гарантирует совместимость любых изменений класса. Сериализация не шифрует данные.', 'class Student implements Serializable {\n    private static final long serialVersionUID = 1L;\n    String name;\n    transient String password;\n}'),
      step('4. Открываем → сохраняем → читаем обратно', 'Files.newOutputStream открывает байтовую запись, а ObjectOutputStream добавляет запись объектов поверх неё. При чтении нужны newInputStream и ObjectInputStream. readObject возвращает общий Object, поэтому (Student) уточняет ожидаемый тип. ClassNotFoundException означает, что при восстановлении не найден нужный класс. В практике оба checked типа объявлены в throws: это передача ошибки, а не обработка. Читаем только созданный нами учебный файл; десериализация чужих недоверенных данных может быть опасной.', 'try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(path))) {\n    out.writeObject(student);\n}\ntry (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(path))) {\n    Student restored = (Student) in.readObject();\n    System.out.println(restored.name);\n    System.out.println(restored.password);\n}', 'Ali\nnull', ['В файл попадает name со значением Ali.', 'password помечен transient, поэтому не сохраняется.', 'После чтения name = Ali, password = null.'])
    ],
    recall: { question: 'Почему password после чтения равен null, хотя до записи там был текст?', answer: 'Поле объявлено transient и не вошло в сохранённое состояние. При восстановлении ссылочное поле получает значение по умолчанию null.' },
    practice: {
      prompt: 'Создай Serializable класс Student с name и transient password. Объяви serialVersionUID = 1L. Создай Student("Ali", "1234"), сохрани в student.bin через ObjectOutputStream, затем прочитай через ObjectInputStream. Путь создай через Paths.get, байтовые потоки — через Files. Выведи восстановленные name и password. Входной файл не требуется: программа сама создаёт или перезаписывает student.bin в рабочей папке.',
      hint: 'Нужны два последовательных try-with-resources: сначала закрыть запись, потом открыть чтение. Не записывай пароль отдельным методом: тогда transient потеряет смысл.',
      explanation: 'Первый блок полностью завершает запись, второй восстанавливает отдельный объект. name сохраняется, password пропускается и становится null. throws IOException, ClassNotFoundException перечисляет возможные ошибки наружу; нормальный пример завершается без них.',
      expected: 'Ali\nnull'
    }
  }, {
    title: 'Жолдар, ағындар және объектіні сақтау',
    goal: 'Файл мекенжайын, дерек тасымалдауды және объект өрістерін сақтауды ажырату.',
    why: 'Бағдарламаға келесі іске қосу үшін мәтінмен қатар объект күйін сақтау қажет болуы мүмкін. 31–33-билеттер шығару ағындарын, Path/Files және сериализацияны сұрайды.',
    terms: [
      term('File және Path', 'Файл не буманың орналасуын сипаттайды. Жол сипаттамасының өзі файлды ашпайды және жасамайды.'),
      term('Paths және Files', 'Paths Path алуға көмектеседі. Files файл әрекеттерін орындайды: оқу, жазу, бар екенін тексеру.'),
      term('Енгізу/шығару ағыны', 'Деректерді бағдарламаға немесе одан ретімен тасымалдау. Бұл коллекцияларды өңдейтін Stream API емес.'),
      term('Serializable', 'Классқа арналған белгі: оның объектілерін Java стандартты сериализациясымен сақтауға болады. Интерфейсте әдіс жоқ.'),
      term('transient', 'Қалыпты сериализацияда өріс өткізіледі. Қалпына келтіргенде әдепкі мәнін алады, мысалы null немесе 0.'),
      term('serialVersionUID', 'Оқу кезінде үйлесімділікті тексеретін сериализацияланатын класс нұсқасының нөмірі. Бұл әр объектінің жеке нөмірі емес.')
    ],
    steps: [
      step('1. Path — мекенжай, Files — әрекет', 'Path java.nio.file пакетіне, File ескі java.io пакетіне жатады. Paths.get("data.txt") және Path.of("data.txt") жолды алады; Files.readString мәтінді түгел оқиды, Files.writeString мәтін жазады. Үлкен файл үшін жол-жолымен оқитын BufferedReader ыңғайлы. File.toPath ескі жол сипаттамасын Path түріне айналдырады. UTF-8 StandardCharsets.UTF_8 арқылы анық беріледі. Бұл әрекеттер IOException лақтыруы мүмкін: файл жоқ, рұқсат жоқ немесе ақау шықты.', 'Path path = Paths.get("data.txt");\nFiles.writeString(path, "Java", StandardCharsets.UTF_8);\nString text = Files.readString(path, StandardCharsets.UTF_8);\nSystem.out.println(text);', 'Java'),
      step('2. Қайсысы байт оқиды, қайсысы мәтін шығарады?', 'InputStream пен OutputStream байт тасымалдайды; Reader мен Writer мәтін таңбаларымен жұмыс істейді. PrintWriter мәтін шығаруға бағытталған, PrintStream — мәтінге ыңғайлы print/println әдістері бар байттық ағын. Екеуі де пішімдеп шығара алады және қатені checkError арқылы тексеру үшін сақтауы мүмкін. System.in — стандартты кіріс (InputStream), System.out — кәдімгі шығыс (PrintStream), System.err — қате хабарларының бөлек ағыны (ол да PrintStream). Әдетте терминалға қосылған, бірақ басқа жаққа бағытталуы мүмкін. out пен err солай аталатын файлдар емес.', 'System.out.println("Result: 25");\nSystem.err.println("Cannot read file");', undefined, ['System.out нәтижені кәдімгі шығысқа жібереді.', 'System.err хабарды қате арнасына жібереді.', 'Екі хабар бір терминалда көрінуі мүмкін; арналары бөлек.']),
      step('3. Сериализация өрістерді сақтайды', 'Сериализация объект күйін сақтап, кейін қалпына келтіру үшін байтқа айналдырады. implements Serializable стандартты механизмді қосады. ObjectOutputStream writeObject арқылы объект жазады, ObjectInputStream readObject арқылы оқиды. transient password жазылмайды, ал static өрістер жеке объект күйіне жатпайды. serialVersionUID private static final long болып жарияланады. UID сәйкестігі үйлесімділікке керек, бірақ кластағы кез келген өзгерістің үйлесімді болуына өзі кепілдік бермейді. Сериализация деректі шифрламайды.', 'class Student implements Serializable {\n    private static final long serialVersionUID = 1L;\n    String name;\n    transient String password;\n}'),
      step('4. Ашамыз → сақтаймыз → қайта оқимыз', 'Files.newOutputStream байттық жазуды ашады, ObjectOutputStream соның үстіне объект жазуды қосады. Оқу үшін newInputStream және ObjectInputStream керек. readObject жалпы Object қайтарады, сондықтан (Student) күтілетін типті нақтылайды. ClassNotFoundException қалпына келтіру кезінде қажетті класс табылмағанын білдіреді. Практикада екі checked тип throws ішінде жарияланған: бұл қатені өңдеу емес, сыртқа беру. Тек өзіміз жасаған оқу файлын оқимыз; бөгде сенімсіз деректі десериализациялау қауіпті болуы мүмкін.', 'try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(path))) {\n    out.writeObject(student);\n}\ntry (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(path))) {\n    Student restored = (Student) in.readObject();\n    System.out.println(restored.name);\n    System.out.println(restored.password);\n}', 'Ali\nnull', ['Файлға Ali мәні бар name түседі.', 'password transient деп белгіленген, сондықтан сақталмайды.', 'Оқыған соң name = Ali, password = null.'])
    ],
    recall: { question: 'Жазуға дейін password ішінде мәтін болса, оқығаннан кейін неге null?', answer: 'Өріс transient деп жарияланғандықтан, сақталған күйге кірмеді. Қалпына келтіргенде сілтемелік өріс әдепкі null мәнін алады.' },
    practice: {
      prompt: 'name және transient password өрістері бар Serializable Student класын жаса. serialVersionUID = 1L жарияла. Student("Ali", "1234") жасап, student.bin ішіне ObjectOutputStream арқылы сақта, кейін ObjectInputStream арқылы оқы. Жолды Paths.get, байттық ағындарды Files арқылы жаса. Қалпына келген name мен password шығар. Кіріс файлы қажет емес: бағдарлама жұмыс бумасында student.bin жасайды немесе қайта жазады.',
      hint: 'Кезектесетін екі try-with-resources керек: алдымен жазуды жап, содан кейін оқуды аш. Құпиясөзді бөлек әдіспен жазба: онда transient мағынасы жоғалады.',
      explanation: 'Бірінші блок жазуды толық аяқтайды, екіншісі бөлек объектіні қалпына келтіреді. name сақталады, password өткізіліп, null болады. throws IOException, ClassNotFoundException ықтимал қателерді сыртқа беретінін көрсетеді; қалыпты мысал оларсыз аяқталады.',
      expected: 'Ali\nnull'
    }
  }, `import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    transient String password;

    Student(String name, String password) {
        this.name = name;
        this.password = password;
    }
}

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Path path = Paths.get("student.bin");
        Student student = new Student("Ali", "1234");
        try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(path))) {
            out.writeObject(student);
        }
        try (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(path))) {
            Student restored = (Student) in.readObject();
            System.out.println(restored.name);
            System.out.println(restored.password);
        }
    }
}`, { stdin: '', stdout: 'Ali\nnull\n', files: {}, outputFiles: {} });

  add('annotations', 'oop', [30], 20, {
    title: 'Аннотация: оставить данные о классе',
    goal: 'Написать @Author, прикрепить её к Report и прочитать имя автора и год.',
    why: 'Инструментам иногда нужна дополнительная информация о классе: кто создал отчёт, как его проверять или обрабатывать. Билет 30 просит собственную аннотацию Author и чтение через reflection.',
    terms: [
      term('Аннотация', 'Метка с дополнительной информацией о коде. Сама по себе не запускает действие.'),
      term('@interface', 'Объявляет тип аннотации. Это не обычный interface с действием вроде greet.'),
      term('@Retention', 'Указывает, до какого этапа сохраняется аннотация: только исходник, class-файл или выполнение.'),
      term('RetentionPolicy.RUNTIME', 'Аннотация сохраняется так, чтобы программа могла читать её во время выполнения.'),
      term('@Target(ElementType.TYPE)', 'Разрешает ставить аннотацию на объявление типа, например класса или интерфейса.'),
      term('Reflection', 'Возможность программы узнать сведения о классе во время работы: имя, методы, поля, аннотации.')
    ],
    steps: [
      step('1. Задаём, какие сведения будут храниться', '@interface Author объявляет нашу метку. String name() и int year() — элементы аннотации, через которые указываются и читаются её значения. Здесь нет тела метода и нет кода приветствия или расчёта: это описание данных.', '@interface Author {\n    String name();\n    int year();\n}'),
      step('2. Разрешаем чтение при запуске', '@Retention и @Target — аннотации над нашей аннотацией: они описывают правила её использования. Для getAnnotation во время работы нужна RUNTIME. Если @Retention не указать, стандартное значение — CLASS: наличие в class-файле ещё не означает доступность через reflection. TYPE разрешает пометить Report, но не отдельный метод.', '@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.TYPE)\n@interface Author {\n    String name();\n    int year();\n}'),
      step('3. Прикрепляем метку и читаем её', 'Report.class даёт объект с описанием класса Report, не создавая новый Report. getAnnotation(Author.class) ищет метку нужного типа и возвращает её либо null. После проверки null методы name() и year() возвращают заданные значения. Аннотацию не нужно создавать через new Author().', '@Author(name = "Ali", year = 2026)\nclass Report {\n}\n\n// Внутри main:\nAuthor author = Report.class.getAnnotation(Author.class);\nif (author != null) {\n    System.out.println(author.name());\n    System.out.println(author.year());\n}', 'Ali\n2026'),
      step('4. Где здесь действие программы', 'Метка хранит Ali и 2026. Чтение выполняет getAnnotation, а вывод — println. Без читающего кода аннотация ничего не напечатает. Проверка null нужна на случай, если метку уберут с Report: тогда попытка author.name() без проверки приведёт к NullPointerException.', undefined, undefined, ['Компиляция сохраняет RUNTIME-аннотацию.', 'Запуск получает описание Report и ищет Author.', 'Если Author найден — печатаем два значения; иначе сообщаем об отсутствии.'])
    ],
    recall: { question: 'Почему @Retention(RUNTIME) нужно явно указать для этой задачи?', answer: 'Мы читаем метку во время работы через getAnnotation. Стандартный срок хранения CLASS не обеспечивает её доступность такому чтению.' },
    practice: {
      prompt: 'Объяви @Author с name типа String и year типа int. Разреши аннотацию на типах и сохрани её до выполнения. Пометь Report значениями name = "Ali", year = 2026. В main получи Author через Report.class.getAnnotation и выведи имя, затем год. Если метки нет, выведи No author. Все классы и аннотация находятся в одном Main.java; public только Main.',
      hint: 'Нужны импорты из java.lang.annotation для Retention, RetentionPolicy, Target, ElementType. После getAnnotation проверь результат на null.',
      explanation: 'RUNTIME делает метку читаемой при запуске, TYPE разрешает её на Report. getAnnotation возвращает представление метки, а name() и year() читают её значения. Работа идёт с описанием класса, поэтому объект Report создавать не требуется.',
      expected: 'Ali\n2026'
    }
  }, {
    title: 'Аннотация: класс туралы дерек қалдыру',
    goal: '@Author жазып, оны Report класына қойып, автор есімі мен жылын оқу.',
    why: 'Құралдарға кейде класс туралы қосымша дерек керек: есепті кім жасады, оны қалай тексеру не өңдеу керек. 30-билет өз Author аннотациясын жасап, reflection арқылы оқуды сұрайды.',
    terms: [
      term('Аннотация', 'Код туралы қосымша ақпарат сақтайтын белгі. Өздігінен әрекет бастамайды.'),
      term('@interface', 'Аннотация типін жариялайды. Бұл greet сияқты әрекеті бар кәдімгі interface емес.'),
      term('@Retention', 'Аннотация қай кезеңге дейін сақталатынын көрсетеді: тек бастапқы код, class-файл немесе орындау.'),
      term('RetentionPolicy.RUNTIME', 'Аннотация бағдарлама орындалған кезде оқи алатындай сақталады.'),
      term('@Target(ElementType.TYPE)', 'Аннотацияны типтің, мысалы класс не интерфейстің жариялануына қоюға рұқсат береді.'),
      term('Reflection', 'Бағдарламаның жұмыс кезінде класс туралы мәлімет алу мүмкіндігі: атауы, әдістері, өрістері, аннотациялары.')
    ],
    steps: [
      step('1. Қандай мәлімет сақталатынын береміз', '@interface Author өз белгімізді жариялайды. String name() және int year() — аннотация элементтері; солар арқылы мәндер беріледі және оқылады. Мұнда әдіс денесі, амандасу не есептеу коды жоқ: бұл деректер сипаттамасы.', '@interface Author {\n    String name();\n    int year();\n}'),
      step('2. Іске қосылғанда оқуға рұқсат береміз', '@Retention және @Target — біздің аннотацияның үстіндегі аннотациялар: олар оны пайдалану ережесін сипаттайды. Жұмыс кезінде getAnnotation үшін RUNTIME керек. @Retention жазылмаса, әдепкі мәні CLASS: class-файлда болуы reflection арқылы қолжетімді дегенді білдірмейді. TYPE Report класын белгілеуге рұқсат береді, жеке әдісті емес.', '@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.TYPE)\n@interface Author {\n    String name();\n    int year();\n}'),
      step('3. Белгіні қойып, оқимыз', 'Report.class жаңа Report жасамай, Report класының сипаттама объектісін береді. getAnnotation(Author.class) қажетті типтегі белгіні іздеп, оны не null қайтарады. null тексерілгеннен кейін name() пен year() берілген мәндерді қайтарады. Аннотацияны new Author() арқылы жасау қажет емес.', '@Author(name = "Ali", year = 2026)\nclass Report {\n}\n\n// main ishinde:\nAuthor author = Report.class.getAnnotation(Author.class);\nif (author != null) {\n    System.out.println(author.name());\n    System.out.println(author.year());\n}', 'Ali\n2026'),
      step('4. Бағдарлама әрекеті қай жерде?', 'Белгі Ali және 2026 сақтайды. Оқуды getAnnotation, шығаруды println орындайды. Оқитын код болмаса, аннотация ештеңе шығармайды. Report ішінен белгіні алып тастау жағдайына null тексеруі керек: тексерусіз author.name() шақыру NullPointerException тудырады.', undefined, undefined, ['Компиляция RUNTIME-аннотацияны сақтайды.', 'Іске қосу Report сипаттамасын алып, Author іздейді.', 'Author табылса — екі мән шығарылады; әйтпесе жоқ екені хабарланады.'])
    ],
    recall: { question: 'Бұл тапсырма үшін неге @Retention(RUNTIME) анық жазылуы керек?', answer: 'Белгіні бағдарлама жұмыс істегенде getAnnotation арқылы оқимыз. Әдепкі CLASS сақтау деңгейі мұндай оқуға қолжетімділікті бермейді.' },
    practice: {
      prompt: 'String типті name және int типті year элементтері бар @Author жарияла. Аннотацияны типтерге қоюға рұқсат беріп, орындауға дейін сақта. Report класын name = "Ali", year = 2026 мәндерімен белгіле. main ішінде Author мәнін Report.class.getAnnotation арқылы алып, есімді, кейін жылды шығар. Белгі болмаса, No author шығар. Барлық класс пен аннотация бір Main.java ішінде; тек Main public болады.',
      hint: 'java.lang.annotation ішінен Retention, RetentionPolicy, Target, ElementType импорттары керек. getAnnotation кейін нәтижені null-ға тексер.',
      explanation: 'RUNTIME белгіні жұмыс кезінде оқуға мүмкіндік береді, TYPE Report үстіне қоюға рұқсат етеді. getAnnotation белгінің көрінісін қайтарады, name() және year() оның мәндерін оқиды. Класс сипаттамасымен жұмыс істейміз, сондықтан Report объектісін жасау қажет емес.',
      expected: 'Ali\n2026'
    }
  }, `import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Author {
    String name();
    int year();
}

@Author(name = "Ali", year = 2026)
class Report {
}

public class Main {
    public static void main(String[] args) {
        Author author = Report.class.getAnnotation(Author.class);
        if (author == null) {
            System.out.println("No author");
        } else {
            System.out.println(author.name());
            System.out.println(author.year());
        }
    }
}`, { stdin: '', stdout: 'Ali\n2026\n', files: {}, outputFiles: {} });

  window.EXAM_GUIDE = (window.EXAM_GUIDE || []).concat(units);
})();

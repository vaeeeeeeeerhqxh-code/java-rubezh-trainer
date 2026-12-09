/* Продолжение: строки, файлы и исключения. test содержит данные для запуска реальной Java. */
(() => {
  const main = (body, imports = '', extra = '', thrown = '') => `${imports}${imports ? '\n\n' : ''}public class Main {\n    public static void main(String[] args)${thrown ? ' throws ' + thrown : ''} {\n${body.split('\n').map(x => '        ' + x).join('\n')}\n    }\n}${extra ? '\n\n' + extra : ''}`;
  const io = 'import java.io.*;\nimport java.util.*;';
  const tasks = [];
  function add(id, topic, title, level, minutes, prompt, input, expected, hints, solution, explanation, pitfalls, checks, test = {}, tags = []) {
    tasks.push({id, topic, title, level, minutes, prompt, input, expected, hints, solution, explanation, pitfalls, checks,
      test: {files: {}, stdin: '', stdout: expected, outputFiles: {}, ...test}, tags});
  }

  add('p45', 'strings', 'Частоты символов без Map', 2, 12,
    'Для строки "banana" выведи каждый различный символ и количество его вхождений. Сохрани порядок первого появления. Используй строки и циклы, без Map и Set. Вход состоит из строчных латинских букв.',
    'banana', 'b 1\na 3\nn 2',
    ['Нужно отличить первое появление символа от повторного.', 'indexOf(ch) возвращает индекс первого появления. Обрабатывай символ только на этом индексе.', 'Для нового символа отдельным циклом посчитай все равные ему символы.'],
    main('String text = "banana";\nfor (int i = 0; i < text.length(); i++) {\n    char ch = text.charAt(i);\n    if (text.indexOf(ch) != i) continue;\n    int count = 0;\n    for (int j = 0; j < text.length(); j++) {\n        if (text.charAt(j) == ch) count++;\n    }\n    System.out.println(ch + " " + count);\n}'),
    'Внешний цикл выбирает символы в исходном порядке, пропуская повторные появления. Внутренний считает частоту выбранного символа. Это простой алгоритм с квадратичным числом сравнений; для длинных текстов удобнее счётчики или Map.',
    ['Счётчик обнуляется для каждого нового символа.', 'Без проверки первого появления буква a вывелась бы трижды.', 'char + int выполняет числовое сложение; пробел-строка обеспечивает текстовый вывод.'],
    ['Буквы выведены в порядке b, a, n.', 'Каждый символ выведен один раз.', 'Количество a равно 3.']);

  add('p46', 'strings', 'Первый неповторяющийся символ', 2, 10,
    'Найди первый символ строки "swiss", который встречается ровно один раз. Выведи его. Если такого символа нет или строка пустая, выведи "Нет". Используются строчные латинские буквы.',
    'swiss', 'w',
    ['Первое и последнее появление уникального символа совпадают.', 'Используй indexOf(ch) и lastIndexOf(ch).', 'Проходи слева направо и прекращай поиск после первого совпадения индексов.'],
    main('String text = "swiss";\nboolean found = false;\nfor (int i = 0; i < text.length(); i++) {\n    char ch = text.charAt(i);\n    if (text.indexOf(ch) == text.lastIndexOf(ch)) {\n        System.out.println(ch);\n        found = true;\n        break;\n    }\n}\nif (!found) System.out.println("Нет");'),
    'У повторяющегося символа первый и последний индексы различаются. При проходе слева направо первый найденный уникальный символ и есть ответ. Флаг позволяет обработать отсутствие ответа.',
    ['break нужен, чтобы не выводить следующие уникальные символы.', 'Символ из строки всегда существует, поэтому здесь индекс не бывает -1.', 'На пустой строке цикл не выполняется.'],
    ['Для swiss получено w.', 'Для aabb получено Нет.', 'Пустая строка не вызывает ошибку.']);

  add('p47', 'strings', 'Сжатие соседних групп', 2, 15,
    'Сожми строку "aaabbcaaaa": каждую соседнюю группу одинаковых букв замени буквой и длиной группы. Даже длину 1 записывай. Несоседние группы не объединяй. Пустая строка должна давать пустую строку.',
    'aaabbcaaaa', 'a3b2c1a4',
    ['Нужно найти конец каждой группы, начиная с её первого символа.', 'Храни два индекса: i — начало, j — первая позиция после группы.', 'Длина группы равна j - i; после записи результата присвой i = j.'],
    main('String text = "aaabbcaaaa";\nStringBuilder result = new StringBuilder();\nint i = 0;\nwhile (i < text.length()) {\n    int j = i + 1;\n    while (j < text.length() && text.charAt(j) == text.charAt(i)) j++;\n    result.append(text.charAt(i)).append(j - i);\n    i = j;\n}\nSystem.out.println(result);'),
    'Каждый проход внешнего цикла обрабатывает целую соседнюю группу. Проверка j < length стоит до charAt(j), поэтому конец строки безопасен. StringBuilder собирает ответ без изменения исходного текста.',
    ['Общий подсчёт частот объединил бы первую и последнюю группы a.', 'Не забудь обновить i: иначе цикл не закончится.', 'Число 1 записывается по условию.'],
    ['Последняя группа обработана.', 'Получено a3b2c1a4.', 'Пустой текст даёт пустой результат.']);

  add('p48', 'strings', 'Очистить текст от пунктуации', 2, 15,
    'Для строки "Java, files! Java? Exceptions." замени каждую группу символов, не являющихся латинскими буквами, одним пробелом. Убери пробелы по краям и приведи слова к нижнему регистру. Выведи очищенную строку и число слов. Для строки без букв число слов равно 0.',
    'Java, files! Java? Exceptions.', 'java files java exceptions\n4',
    ['replaceAll принимает регулярное выражение.', 'Выражение [^A-Za-z]+ означает одну или несколько не-латинских-букв.', 'После trim проверь пустоту, прежде чем считать части split(" ").'],
    main('String text = "Java, files! Java? Exceptions.";\nString clean = text.replaceAll("[^A-Za-z]+", " ")\n                   .trim().toLowerCase(java.util.Locale.ROOT);\nint count = clean.isEmpty() ? 0 : clean.split(" ").length;\nSystem.out.println(clean);\nSystem.out.println(count);'),
    'Квадратные скобки описывают набор символов, ^ внутри начала набора означает отрицание, + — группу длиной от одного. Все разделители нормализуются в один обычный пробел, поэтому последующее разделение однозначно.',
    ['В этой задаче латинский алфавит задан явно: кириллица тоже будет заменена.', 'replace работает с буквальным текстом, replaceAll — с регулярным выражением.', 'Пустой текст нельзя считать одним словом.'],
    ['Пунктуация убрана.', 'Между словами ровно один пробел.', 'Количество равно 4, а для !!! равно 0.']);

  add('p49', 'strings', 'Переформатировать дату', 2, 10,
    'Преобразуй строку "09.12.2026" из формата dd.MM.yyyy в yyyy-MM-dd. В этой задаче гарантирована корректная календарная дата: день и месяц по две цифры, год — четыре. Не преобразуй компоненты в числа, чтобы сохранить ведущие нули.',
    '09.12.2026', '2026-12-09',
    ['Дата содержит три части, разделённые точкой.', 'В split точка имеет специальный смысл, поэтому её нужно экранировать.', 'В Java-коде разделитель записывается как "\\."; поменяй порядок частей на 2, 1, 0.'],
    main('String date = "09.12.2026";\nString[] parts = date.split("\\\\.");\nString result = parts[2] + "-" + parts[1] + "-" + parts[0];\nSystem.out.println(result);'),
    'split принимает регулярное выражение. Экранированная точка означает именно символ точки. Компоненты остаются строками, поэтому 09 не превращается в 9. Проверку календарной корректности условие не требует.',
    ['split(".") означает разделение по любому символу, а не по точке.', 'parseInt потеряет ведущие нули.', 'Перестановка формата не является проверкой допустимости даты.'],
    ['Получено 2026-12-09.', 'Ведущий ноль дня сохранён.', 'Точка разделяется буквально.']);

  add('p50', 'strings', 'Имя и домен из адресной строки', 2, 15,
    'Разбери строку "Ali <ali@example.com>; Dana <dana@test.kz>". Для каждого контакта выведи имя и домен через пробел. Гарантирован простой формат: имя, пробел, адрес в <>, контакты разделены ;. В каждом адресе ровно один @. Полную проверку корректности email делать не нужно.',
    'Ali <ali@example.com>; Dana <dana@test.kz>', 'Ali example.com\nDana test.kz',
    ['Сначала раздели контакты по точке с запятой.', 'В каждом контакте найди < и >, отдельно извлеки имя и адрес.', 'Домен — часть адреса после @. Используй trim для имени.'],
    main('String text = "Ali <ali@example.com>; Dana <dana@test.kz>";\nfor (String contact : text.split(";")) {\n    int left = contact.indexOf("<");\n    int right = contact.indexOf(">");\n    String name = contact.substring(0, left).trim();\n    String email = contact.substring(left + 1, right);\n    String domain = email.substring(email.indexOf("@") + 1);\n    System.out.println(name + " " + domain);\n}'),
    'Каждый шаг сужает обрабатываемый фрагмент: список контактов, один контакт, email, затем домен. Границы substring исключают конечный индекс, поэтому символ > не попадает в адрес.',
    ['Индексы из contact нельзя применять к более короткой строке email.', 'Это разбор заданного формата, а не универсальный email-валидатор.', 'Пробел после ; попадает в начало контакта и убирается trim.'],
    ['Имя не содержит < или лишних пробелов.', 'Домен не содержит @ и >.', 'Оба контакта обработаны циклом.']);

  add('p51', 'strings', 'Самое длинное слово-палиндром', 3, 22,
    'В строке "java level noon rotor code" найди самое длинное слово-палиндром. Слова состоят из строчных латинских букв и разделены одним или несколькими пробелами. При равной длине выбери первое. Если палиндромов нет или строка пустая, выведи "Не найдено". Однобуквенное слово считается палиндромом.',
    'java level noon rotor code', 'level',
    ['Сначала выдели слова. Для каждого нужен свой флаг palindrome.', 'Проверь симметричные символы слова до середины.', 'Лучший результат обновляй только для палиндрома, который строго длиннее текущего.'],
    main('String text = "java level noon rotor code".trim();\nString best = "";\nif (!text.isEmpty()) {\n    for (String word : text.split("\\\\s+")) {\n        boolean palindrome = true;\n        for (int i = 0; i < word.length() / 2; i++) {\n            if (word.charAt(i) != word.charAt(word.length() - 1 - i)) {\n                palindrome = false;\n                break;\n            }\n        }\n        if (palindrome && word.length() > best.length()) best = word;\n    }\n}\nSystem.out.println(best.isEmpty() ? "Не найдено" : best);'),
    'Здесь совмещены разделение текста, проверка каждого слова и поиск максимума. Флаг создаётся заново для каждого слова. Строгое сравнение длины сохраняет level при встрече равного по длине rotor.',
    ['Флаг вне внешнего цикла может сохранить ошибку предыдущего слова.', 'Вывод внутри поиска покажет промежуточные рекорды.', 'Сравнение >= выберет последний палиндром той же длины.'],
    ['Выбран level, а не rotor.', 'Обычные длинные слова не побеждают палиндромы.', 'Пустой текст обработан.'], {}, ['challenge']);

  add('p52', 'strings', 'Анаграммы с учётом повторов', 3, 20,
    'Проверь, являются ли строки "Listen" и "Silent" анаграммами: набор букв и число каждой буквы должны совпадать. Игнорируй регистр и обычные пробелы. Других символов нет. Выведи YES или NO. Используй массив счётчиков на 26 латинских букв.',
    'Listen\nSilent', 'YES',
    ['Приведи обе строки к нижнему регистру и убери пробелы.', 'Для буквы ch индекс счётчика равен ch - \'a\'.', 'Для первой строки увеличивай счётчики, для второй уменьшай. В конце все должны быть нулевыми.'],
    main('String first = "Listen".replace(" ", "").toLowerCase(java.util.Locale.ROOT);\nString second = "Silent".replace(" ", "").toLowerCase(java.util.Locale.ROOT);\nint[] counts = new int[26];\nfor (int i = 0; i < first.length(); i++) counts[first.charAt(i) - \'a\']++;\nfor (int i = 0; i < second.length(); i++) counts[second.charAt(i) - \'a\']--;\nboolean equal = true;\nfor (int count : counts) {\n    if (count != 0) { equal = false; break; }\n}\nSystem.out.println(equal ? "YES" : "NO");'),
    'Каждая позиция массива соответствует одной букве. Разность частот выявляет и отсутствие буквы, и неверное число повторений. Например, aab и abb не являются анаграммами, хотя набор разных букв одинаков.',
    ['Set не учитывает число повторений.', 'Индекс ch - \'a\' применим только к буквам a–z по условию.', 'Одинаковая длина сама по себе не означает анаграмму.'],
    ['Listen и Silent дают YES.', 'aab и abb дают NO.', 'Пробелы и регистр не влияют на результат.'], {}, ['challenge']);

  const groupInput = 'Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana\nSara;23;Almaty';
  add('p53', 'files', 'Отчёт отдельно по каждому городу', 3, 22,
    'Прочитай input.txt с корректными записями имя;возраст;город. Для каждого города выведи название, количество людей и средний возраст с двумя знаками после точки. Города расположи по алфавиту. Пустой файл должен дать "Нет данных". Возраста целые 0–120, пробелов вокруг полей нет.',
    groupInput, 'Almaty 2 22.00\nAstana 2 18.50',
    ['Ключ TreeMap — город, значение может хранить сумму и количество.', 'Для нового города создай int[2]; первая ячейка — сумма, вторая — количество.', 'После чтения пройди по entrySet и вычисли среднее через double.'],
    main('Map<String, int[]> groups = new TreeMap<>();\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        int age = Integer.parseInt(p[1]);\n        int[] stats = groups.computeIfAbsent(p[2], city -> new int[2]);\n        stats[0] += age;\n        stats[1]++;\n    }\n}\nif (groups.isEmpty()) System.out.println("Нет данных");\nfor (Map.Entry<String, int[]> entry : groups.entrySet()) {\n    int[] stats = entry.getValue();\n    System.out.printf(Locale.US, "%s %d %.2f%n", entry.getKey(), stats[1], (double) stats[0] / stats[1]);\n}', io, '', 'FileNotFoundException'),
    'TreeMap хранит города в естественном порядке строк. computeIfAbsent создаёт массив только при первом появлении города; дальнейшие записи меняют существующие счётчики. В этой задаче main передаёт ошибку открытия файла через throws FileNotFoundException.',
    ['Один общий sum не даст отдельные средние по городам.', 'Счётчик группы увеличивается при каждом её человеке.', 'Вещественное деление выполняется до форматирования.'],
    ['У каждого города собственные сумма и количество.', 'Города отсортированы.', 'Пустой файл обработан.'], {files: {'input.txt': groupInput}});

  const scoreInput = 'Ali;75\nDana;90\nArman;90\nSara;60';
  add('p54', 'files', 'Рейтинг: баллы вниз, имена вверх', 3, 22,
    'Прочитай input.txt формата имя;балл. Записи корректны, баллы целые 0–100, имена латинскими буквами. Выведи имя и балл в порядке убывания балла. При одинаковых баллах сортируй по имени в естественном порядке String. Пустой файл ничего не выводит.',
    scoreInput, 'Arman 90\nDana 90\nAli 75\nSara 60',
    ['Прочитанные записи сначала сохрани в список.', 'Comparator должен сначала сравнивать баллы в обратном порядке.', 'При равенстве баллов используй name.compareTo. Integer.compare безопаснее вычитания.'],
    main('List<StudentRow> students = new ArrayList<>();\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        students.add(new StudentRow(p[0], Integer.parseInt(p[1])));\n    }\n}\nstudents.sort((left, right) -> {\n    int byScore = Integer.compare(right.score, left.score);\n    return byScore != 0 ? byScore : left.name.compareTo(right.name);\n});\nfor (StudentRow student : students) System.out.println(student.name + " " + student.score);', io,
    'class StudentRow {\n    String name;\n    int score;\n    StudentRow(String name, int score) { this.name = name; this.score = score; }\n}', 'FileNotFoundException'),
    'Сортировка использует два ключа. Перестановка аргументов Integer.compare даёт убывание баллов. Имя сравнивается только при равенстве первого ключа. Список сохраняет отдельные записи, даже если баллы совпадают.',
    ['Сортировка строковых баллов может дать лексикографический, а не числовой порядок.', 'Set может потерять записи; здесь нужен List.', 'Оба условия сортировки должны быть согласованными.'],
    ['90 располагается перед 75.', 'Arman идёт перед Dana при 90 баллах.', 'Все четыре записи сохранены.'], {files: {'input.txt': scoreInput}});

  const dupInput = '  Ali;19;Astana  \nDana;21;Almaty\nAli;19;Astana\n\nDana;21;Almaty\nArman;18;Astana';
  add('p55', 'files', 'Удалить повторные строки файла', 2, 15,
    'Прочитай input.txt, убери обычные пробелы по краям каждой строки, пропусти пустые строки и удали точные повторы оставшегося текста. Запиши результат в output.txt в UTF-8, сохранив порядок первого появления. В консоль выведи количество записанных строк. Пробелы внутри строки не меняй.',
    dupInput, 'output.txt:\nAli;19;Astana\nDana;21;Almaty\nArman;18;Astana\n\nКонсоль:\n3',
    ['LinkedHashSet сохраняет уникальные строки в порядке вставки.', 'Сначала trim и проверка isEmpty, потом add.', 'После чтения перебери набор и запиши его через PrintWriter.'],
    main('Set<String> unique = new LinkedHashSet<>();\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine().trim();\n        if (!line.isEmpty()) unique.add(line);\n    }\n}\ntry (PrintWriter writer = new PrintWriter("output.txt", "UTF-8")) {\n    for (String line : unique) writer.println(line);\n}\nSystem.out.println(unique.size());', io, '', 'IOException'),
    'Очистка выполняется до проверки уникальности: строки с разными внешними пробелами становятся одинаковыми. LinkedHashSet сохраняет первый вариант в нормализованном виде. Output.txt перезаписывается.',
    ['HashSet не гарантирует исходный порядок.', 'Внутренние пробелы остаются значимыми.', 'Пустые строки нельзя добавлять в результат.'],
    ['Повторные Ali и Dana записаны один раз.', 'Порядок первых появлений сохранён.', 'В консоли выведено 3.'], {files: {'input.txt': dupInput}, stdout: '3', outputFiles: {'output.txt': 'Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana\n'}});

  add('p56', 'files', 'Соединить два файла по id', 3, 22,
    'В people.txt находятся записи id;имя, в scores.txt — id;балл. В каждом файле id уникальны. Для каждого человека выведи имя и его балл в порядке people.txt. Если балла нет, выведи "Нет балла" после имени. Баллы неизвестных людей не выводи. Все записи корректны.',
    'people.txt:\n1;Ali\n2;Dana\n3;Arman\n\nscores.txt:\n2;90\n1;75\n4;80', 'Ali 75\nDana 90\nArman Нет балла',
    ['Загрузи scores.txt в Map: id → балл.', 'Затем читай people.txt и ищи значение по id.', 'getOrDefault позволяет подставить текст Нет балла для отсутствующего ключа.'],
    main('Map<String, String> scores = new HashMap<>();\ntry (Scanner scan = new Scanner(new File("scores.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        scores.put(p[0], p[1]);\n    }\n}\ntry (Scanner scan = new Scanner(new File("people.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        System.out.println(p[1] + " " + scores.getOrDefault(p[0], "Нет балла"));\n    }\n}', io, '', 'FileNotFoundException'),
    'Файлы связываются по общему ключу id, а не по номерам строк. Внешний порядок определяет people.txt. Map нужен только для быстрого поиска балла, поэтому его внутренний порядок не важен.',
    ['Нельзя соединять первую строку одного файла с первой строкой другого.', 'Отсутствующий балл не равен нулю.', 'Запись id 4 в scores не создаёт нового человека.'],
    ['Ali получил 75, а Dana 90.', 'Arman не пропал из вывода.', 'Id 4 не выводится.'], {files: {'people.txt': '1;Ali\n2;Dana\n3;Arman', 'scores.txt': '2;90\n1;75\n4;80'}});

  add('p57', 'files', 'Что добавилось и что исчезло', 3, 18,
    'В before.txt и after.txt перечислены имена, по одному на строке. Удали внешние пробелы, игнорируй пустые строки и повторы. Выведи раздел "Добавлены:" с именами только из after, затем "Удалены:" с именами только из before. Внутри разделов отсортируй имена. Заголовки выводи даже при пустом разделе.',
    'before.txt:\nAli\nArman\nSara\n\nafter.txt:\nDana\nArman\nSara\nDana', 'Добавлены:\nDana\nУдалены:\nAli',
    ['Нужны два множества имён.', 'Для добавленных перебирай after и проверяй отсутствие в before.', 'TreeSet одновременно убирает повторы и сортирует.'],
    main('Set<String> before = Names.read("before.txt");\nSet<String> after = Names.read("after.txt");\nSystem.out.println("Добавлены:");\nfor (String name : after) if (!before.contains(name)) System.out.println(name);\nSystem.out.println("Удалены:");\nfor (String name : before) if (!after.contains(name)) System.out.println(name);', io,
    'class Names {\n    static Set<String> read(String path) throws FileNotFoundException {\n        Set<String> names = new TreeSet<>();\n        try (Scanner scan = new Scanner(new File(path), "UTF-8")) {\n            while (scan.hasNextLine()) {\n                String name = scan.nextLine().trim();\n                if (!name.isEmpty()) names.add(name);\n            }\n        }\n        return names;\n    }\n}', 'FileNotFoundException'),
    'Разность after и before показывает добавленные элементы; обратная разность — удалённые. Общий метод чтения используется дважды и каждый раз создаёт отдельный набор.',
    ['Общие элементы Arman и Sara не относятся ни к одному изменению.', 'Проверка == не сравнивает содержимое множества с именем.', 'Повторы строк не означают несколько добавлений.'],
    ['Dana добавлена один раз.', 'Ali удалён.', 'Одинаковые файлы выводят только два заголовка.'], {files: {'before.txt': 'Ali\nArman\nSara', 'after.txt': 'Dana\nArman\nSara\nDana'}});

  const averageInput = 'Ali;60\nDana;90\nArman;75\nSara;55';
  add('p58', 'files', 'Кто выше среднего балла', 3, 20,
    'Прочитай input.txt формата имя;балл. Сначала вычисли средний балл всех записей, затем запиши в output.txt в UTF-8 только людей с баллом строго выше среднего, сохранив исходный порядок. Первая строка файла — среднее с двумя знаками после точки, следующие — имя и балл. Если вход пуст, запиши "Нет данных". Записи корректны, баллы 0–100.',
    averageInput, 'output.txt:\n70.00\nDana 90\nArman 75',
    ['Среднее станет известно только после чтения всех записей.', 'Сохрани записи в списке, одновременно накапливая сумму.', 'После вычисления среднего повторно пройди по сохранённым записям.'],
    main('List<String[]> rows = new ArrayList<>();\nint sum = 0;\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        rows.add(p);\n        sum += Integer.parseInt(p[1]);\n    }\n}\ntry (PrintWriter writer = new PrintWriter("output.txt", "UTF-8")) {\n    if (rows.isEmpty()) {\n        writer.println("Нет данных");\n    } else {\n        double average = (double) sum / rows.size();\n        writer.printf(Locale.US, "%.2f%n", average);\n        for (String[] row : rows) {\n            if (Integer.parseInt(row[1]) > average) writer.println(row[0] + " " + row[1]);\n        }\n    }\n}', io, '', 'IOException'),
    'Сравнивать человека со средним текущего префикса файла нельзя: окончательное среднее зависит и от следующих записей. Сохранённый список позволяет выполнить отдельный проход после получения итогового среднего.',
    ['Не округляй среднее до сравнения: форматирование относится только к выводу.', 'При пустом файле деление не выполняется.', 'Равный среднему балл по условию не подходит.'],
    ['Среднее равно 70.00.', 'Выведены Dana и Arman в исходном порядке.', 'Баллы, равные среднему, не включены.'], {files: {'input.txt': averageInput}, stdout: '', outputFiles: {'output.txt': '70.00\nDana 90\nArman 75\n'}});

  const wordsInput = 'Java, code java!\nFile code test.\nJava file CODE';
  add('p59', 'files', 'Три самых частых слова', 3, 25,
    'Прочитай input.txt. Слова состоят из латинских букв; остальные символы считай разделителями. Игнорируй регистр. Выведи не больше трёх самых частых слов с количеством. Сортируй по убыванию частоты, при равенстве — по слову по алфавиту. Если слов нет, выведи "Нет слов".',
    wordsInput, 'code 3\njava 3\nfile 2',
    ['Сначала нужна Map частот: нормализуй каждую строку и раздели её на слова.', 'Чтобы сортировать по значениям, перенеси entrySet в список.', 'Comparator сначала сравнивает частоты в обратном порядке, затем ключи. Вывод ограничь Math.min(3, size).'],
    main('Map<String, Integer> counts = new HashMap<>();\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String clean = scan.nextLine().replaceAll("[^A-Za-z]+", " ").trim().toLowerCase(Locale.ROOT);\n        if (clean.isEmpty()) continue;\n        for (String word : clean.split(" ")) counts.put(word, counts.getOrDefault(word, 0) + 1);\n    }\n}\nList<Map.Entry<String, Integer>> entries = new ArrayList<>(counts.entrySet());\nentries.sort((a, b) -> {\n    int frequency = Integer.compare(b.getValue(), a.getValue());\n    return frequency != 0 ? frequency : a.getKey().compareTo(b.getKey());\n});\nif (entries.isEmpty()) System.out.println("Нет слов");\nfor (int i = 0; i < Math.min(3, entries.size()); i++) {\n    Map.Entry<String, Integer> entry = entries.get(i);\n    System.out.println(entry.getKey() + " " + entry.getValue());\n}', io, '', 'FileNotFoundException'),
    'Задача объединяет чтение файла, очистку текста, накопление частот и сортировку по двум ключам. HashMap не определяет порядок, но итоговый список имеет явно заданный Comparator, поэтому вывод воспроизводим.',
    ['TreeMap по умолчанию сортирует по слову, а не по частоте.', 'Пустая строка после очистки не является словом.', 'Если слов меньше трёх, нельзя обращаться к несуществующему индексу.'],
    ['Code и CODE учитываются вместе.', 'При частоте 3 code идёт перед java.', 'Выведено не больше трёх записей.'], {files: {'input.txt': wordsInput}}, ['challenge']);

  add('p60', 'files', 'Остатки после операций', 3, 25,
    'В balances.txt даны имя;остаток, имена уникальны. В operations.txt — имя;изменение, положительное или отрицательное целое. Применяй все операции к известным именам, неизвестные пропускай и считай. Запиши итоговые остатки по алфавиту в output.txt в UTF-8. В консоль выведи количество пропущенных операций. Отрицательные остатки разрешены, все записи корректны и результаты помещаются в int.',
    'balances.txt:\nAli;100\nDana;50\n\noperations.txt:\nAli;-30\nDana;20\nAli;10\nArman;99', 'output.txt:\nAli;80\nDana;70\n\nКонсоль:\n1',
    ['Загрузи начальные остатки в TreeMap.', 'Перед применением операции проверь containsKey.', 'Новое значение равно старому плюс изменение. Незнакомое имя не должно автоматически создавать счёт.'],
    main('Map<String, Integer> balances = new TreeMap<>();\ntry (Scanner scan = new Scanner(new File("balances.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        balances.put(p[0], Integer.parseInt(p[1]));\n    }\n}\nint skipped = 0;\ntry (Scanner scan = new Scanner(new File("operations.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] p = scan.nextLine().split(";");\n        if (!balances.containsKey(p[0])) { skipped++; continue; }\n        balances.put(p[0], balances.get(p[0]) + Integer.parseInt(p[1]));\n    }\n}\ntry (PrintWriter writer = new PrintWriter("output.txt", "UTF-8")) {\n    for (Map.Entry<String, Integer> entry : balances.entrySet()) writer.println(entry.getKey() + ";" + entry.getValue());\n}\nSystem.out.println(skipped);', io, '', 'IOException'),
    'Map содержит текущее состояние каждого известного счёта. Каждая операция обновляет существующее значение. Итоговый файл открывается после чтения и обработки обоих исходных файлов.',
    ['put имени и изменения без сложения потеряет прежний остаток.', 'Неизвестные имена по условию не добавляются.', 'Повторные операции одного имени надо применить все.'],
    ['Ali имеет 80 после двух операций.', 'Dana имеет 70.', 'Arman отсутствует в выходе, пропусков 1.'], {files: {'balances.txt': 'Ali;100\nDana;50', 'operations.txt': 'Ali;-30\nDana;20\nAli;10\nArman;99'}, stdout: '1', outputFiles: {'output.txt': 'Ali;80\nDana;70\n'}}, ['challenge']);

  add('p61', 'exceptions', 'Вложенные try и внешний finally', 3, 18,
    'Обработай массив {"abc", "0", "2"}. Во внутреннем try преобразуй строку в int, при NumberFormatException выведи "Формат" и перейди к следующему элементу. Во внешнем try раздели 10 на полученное число; при ArithmeticException выведи "Ноль". В finally внешнего блока всегда печатай "Конец записи". Корректный результат деления тоже выводи.',
    'abc\n0\n2', 'Формат\nКонец записи\nНоль\nКонец записи\n5\nКонец записи',
    ['Внутренний catch обрабатывает только преобразование.', 'continue из вложенного catch не отменяет finally внешнего try.', 'Переменную number объяви во внешнем try перед внутренним try, чтобы использовать после него.'],
    main('String[] values = {"abc", "0", "2"};\nfor (String value : values) {\n    try {\n        int number;\n        try {\n            number = Integer.parseInt(value);\n        } catch (NumberFormatException error) {\n            System.out.println("Формат");\n            continue;\n        }\n        System.out.println(10 / number);\n    } catch (ArithmeticException error) {\n        System.out.println("Ноль");\n    } finally {\n        System.out.println("Конец записи");\n    }\n}'),
    'Исключение сначала ищет подходящий обработчик в ближайшем try. Continue переводит выполнение к следующему элементу, но перед выходом из внешнего try выполняется finally. Для нормального завершения и арифметической ошибки finally тоже выполняется.',
    ['NumberFormatException и ArithmeticException не находятся в отношении родитель–потомок.', 'Код после неуспешного преобразования не должен использовать неинициализированное number.', 'Finally выполняется перед continue, а не после начала следующей итерации.'],
    ['Конец записи выведено три раза.', 'Для abc деление не выполняется.', 'После ошибки нуля обработано значение 2.']);

  add('p62', 'exceptions', 'Сохранить исходную причину ошибки', 3, 18,
    'Создай checked-исключение DataException с конструктором (String message, Throwable cause). В методе Parser.read(String text) преобразуй текст в int; NumberFormatException оберни в DataException с сообщением "Не удалось прочитать число" и исходной причиной. В main вызови метод с "abc", поймай DataException и выведи сообщение и простое имя класса причины.',
    'abc', 'Не удалось прочитать число\nNumberFormatException',
    ['Конструктор исключения может вызвать super(message, cause).', 'В catch используй throw new DataException("...", error).', 'Внешний catch читает error.getCause().getClass().getSimpleName().'],
    main('try {\n    System.out.println(Parser.read("abc"));\n} catch (DataException error) {\n    System.out.println(error.getMessage());\n    System.out.println(error.getCause().getClass().getSimpleName());\n}', '',
    'class DataException extends Exception {\n    DataException(String message, Throwable cause) { super(message, cause); }\n}\nclass Parser {\n    static int read(String text) throws DataException {\n        try {\n            return Integer.parseInt(text);\n        } catch (NumberFormatException error) {\n            throw new DataException("Не удалось прочитать число", error);\n        }\n    }\n}'),
    'Обёртка даёт вызывающему коду сообщение уровня задачи, а cause сохраняет техническую причину. Это новое исключение, связанное с исходным. Метод объявляет передачу checked-исключения, main его обрабатывает.',
    ['Новый объект без передачи cause потерял бы связь с исходной ошибкой.', 'getCause может быть null у исключений без причины; здесь причина гарантированно передана.', 'throws сам по себе не выбрасывает ошибку.'],
    ['DataException наследуется от Exception.', 'Исходная NumberFormatException сохранена как cause.', 'Main не использует общий throws Exception.']);

  add('p63', 'exceptions', 'Перехватить и выбросить дальше', 2, 15,
    'В классе Divider создай static int divide(int a, int b). Внутри метода выполни целочисленное деление в try. В catch ArithmeticException выведи "Метод заметил ошибку" и повторно выбрось тот же объект исключения. В main вызови divide(10, 0), поймай ошибку и выведи "Main обработал ошибку".',
    'divide(10, 0)', 'Метод заметил ошибку\nMain обработал ошибку',
    ['Повторный выброс делается через throw error.', 'Внутренний catch может выполнить действие и передать ошибку дальше.', 'В main вызов метода тоже должен находиться внутри try.'],
    main('try {\n    System.out.println(Divider.divide(10, 0));\n} catch (ArithmeticException error) {\n    System.out.println("Main обработал ошибку");\n}', '',
    'class Divider {\n    static int divide(int a, int b) {\n        try {\n            return a / b;\n        } catch (ArithmeticException error) {\n            System.out.println("Метод заметил ошибку");\n            throw error;\n        }\n    }\n}'),
    'Throw error передаёт тот же объект исключения вызывающему коду. Метод не возвращает обычное число по этому пути. ArithmeticException является unchecked, поэтому throws в сигнатуре необязателен.',
    ['Просто вывод в catch без throw завершил бы обработку внутри метода.', 'throw new создал бы другой объект, а условие требует тот же.', 'Ошибка не считается окончательно обработанной, если catch выбросил её снова.'],
    ['Сначала выведено сообщение метода.', 'Main получил повторно выброшенную ошибку.', 'Для divide(10, 2) возвращается 5 без сообщений ошибок.']);

  add('p64', 'exceptions', 'Ошибка работы и ошибка закрытия', 3, 20,
    'Создай DemoResource implements AutoCloseable. Его close() должен выбрасывать IOException("Ошибка закрытия"). В try-with-resources после создания ресурса выбрось IllegalStateException("Ошибка работы"). Перехвати результат и выведи главное сообщение с префиксом "Главная: ", затем все suppressed-сообщения с префиксом "Подавленная: ".',
    'Ошибка в теле try и ошибка при close()', 'Главная: Ошибка работы\nПодавленная: Ошибка закрытия',
    ['При сбое тела try ошибка закрытия обычно становится подавленной.', 'Список подавленных исключений доступен через getSuppressed().', 'Можно обработать IOException | IllegalStateException одним catch и перебрать Throwable[].'],
    main('try (DemoResource resource = new DemoResource()) {\n    throw new IllegalStateException("Ошибка работы");\n} catch (IOException | IllegalStateException error) {\n    System.out.println("Главная: " + error.getMessage());\n    for (Throwable suppressed : error.getSuppressed()) {\n        System.out.println("Подавленная: " + suppressed.getMessage());\n    }\n}', 'import java.io.IOException;',
    'class DemoResource implements AutoCloseable {\n    @Override\n    public void close() throws IOException {\n        throw new IOException("Ошибка закрытия");\n    }\n}'),
    'Try-with-resources сохраняет ошибку основного действия, а сбой close прикрепляет к ней как suppressed. Это отличается от cause: cause описывает причинную цепочку обёрток, suppressed — дополнительную ошибку, которую не сделали основной.',
    ['getCause не возвращает список ошибок закрытия.', 'Ресурс должен реализовывать AutoCloseable.', 'close вызывается автоматически, даже если тело try выбросило исключение.'],
    ['Главной осталась Ошибка работы.', 'Ошибка закрытия доступна через getSuppressed.', 'Ручной вызов close в теле не добавлен.']);

  add('p65', 'exceptions', 'Два ресурса закрываются в обратном порядке', 3, 22,
    'Создай Resource implements AutoCloseable с именем в конструкторе. close() выводит "Закрытие: имя" и выбрасывает IOException с именем как сообщением. Открой в одном try-with-resources ресурсы A, затем B. В теле выведи "Работа" без ошибки. В catch выведи главную ошибку с префиксом "Главная: " и suppressed с префиксом "Подавленная: ".',
    'Открытие A, затем B; оба close() завершаются IOException.', 'Работа\nЗакрытие: B\nЗакрытие: A\nГлавная: B\nПодавленная: A',
    ['Ресурсы закрываются в порядке, обратном объявлению.', 'Первый сбой close становится главным, если тело try прошло успешно.', 'Даже если close ресурса B выбросит исключение, Java попробует закрыть A.'],
    main('try (Resource a = new Resource("A"); Resource b = new Resource("B")) {\n    System.out.println("Работа");\n} catch (IOException error) {\n    System.out.println("Главная: " + error.getMessage());\n    for (Throwable suppressed : error.getSuppressed()) {\n        System.out.println("Подавленная: " + suppressed.getMessage());\n    }\n}', 'import java.io.IOException;',
    'class Resource implements AutoCloseable {\n    private final String name;\n    Resource(String name) { this.name = name; }\n    @Override\n    public void close() throws IOException {\n        System.out.println("Закрытие: " + name);\n        throw new IOException(name);\n    }\n}'),
    'B закрывается первым и создаёт основное исключение. Затем закрытие A тоже выполняется, а его ошибка добавляется к основной как suppressed. Такой порядок позволяет закрывать зависимые ресурсы в обратном порядке их создания.',
    ['Ресурсы не закрываются слева направо.', 'Ошибка B не отменяет попытку закрыть A.', 'В catch приходит одна основная ошибка со списком дополнительных, а не два независимых вызова catch.'],
    ['Закрытие B выведено раньше A.', 'Главное сообщение B.', 'В suppressed находится A.'], {}, ['challenge']);

  add('p66', 'exceptions', 'Собрать все ошибки проверки', 3, 22,
    'Создай checked-исключение ValidationException, которое хранит список сообщений. Пароль не null. Метод PasswordRules.check(String password) проверяет два правила: длина не меньше 8 и наличие хотя бы одной цифры 0–9. Собери все нарушения и выбрось одно исключение со списком, если он непуст. Для пароля "abc" выведи все сообщения: "Меньше 8 символов" и "Нет цифры". Для корректного пароля main выводит OK.',
    'abc', 'Меньше 8 символов\nНет цифры',
    ['Список ошибок создаётся внутри проверки.', 'Не выбрасывай исключение после первой проверки: сначала выполни обе.', 'В конструкторе исключения скопируй список; getter может вернуть неизменяемое представление.'],
    main('try {\n    PasswordRules.check("abc");\n    System.out.println("OK");\n} catch (ValidationException error) {\n    for (String message : error.getErrors()) System.out.println(message);\n}', 'import java.util.*;',
    'class ValidationException extends Exception {\n    private final List<String> errors;\n    ValidationException(List<String> errors) {\n        super("Ошибки проверки");\n        this.errors = Collections.unmodifiableList(new ArrayList<>(errors));\n    }\n    List<String> getErrors() { return errors; }\n}\nclass PasswordRules {\n    static void check(String password) throws ValidationException {\n        List<String> errors = new ArrayList<>();\n        if (password.length() < 8) errors.add("Меньше 8 символов");\n        boolean digit = false;\n        for (int i = 0; i < password.length(); i++) {\n            char ch = password.charAt(i);\n            if (ch >= \'0\' && ch <= \'9\') digit = true;\n        }\n        if (!digit) errors.add("Нет цифры");\n        if (!errors.isEmpty()) throw new ValidationException(errors);\n    }\n}'),
    'Одно checked-исключение может нести несколько результатов проверки. Независимые правила выполняются до throw. Защитная копия списка не позволяет вызывающему коду случайно изменить сохранённые сведения об ошибках. Пароль по условию не null.',
    ['Ранний throw после длины скрывает отсутствие цифры.', 'Наличие буквы o не считается цифрой 0.', 'Нельзя забыть throws ValidationException у проверяющего метода.'],
    ['Для abc выведены два нарушения.', 'Для abcdefg1 выведено OK.', 'Список сообщений не зависит от дальнейшего изменения исходного списка.']);

  add('p67', 'exceptions', 'Разделить ошибку файла и ошибку данных', 3, 22,
    'Создай checked-исключение AgeException. Метод AgeLoader.load(String path) должен прочитать первую строку файла и вернуть возраст 0–120. Пустой файл или текст, не являющийся целым числом в этом диапазоне, дают AgeException("Неверный возраст"). При невозможности открыть файл передавай FileNotFoundException. Main различает эти два типа: выводит сообщение AgeException либо "Нет файла". Для input.txt с 150 ожидается ошибка данных.',
    'input.txt:\n150', 'Неверный возраст',
    ['У метода может быть несколько checked-исключений в throws.', 'Проверь наличие первой строки до nextLine.', 'NumberFormatException преобразуй в AgeException, а ошибку открытия не маскируй под плохой возраст.'],
    main('try {\n    System.out.println(AgeLoader.load("input.txt"));\n} catch (AgeException error) {\n    System.out.println(error.getMessage());\n} catch (FileNotFoundException error) {\n    System.out.println("Нет файла");\n}', io,
    'class AgeException extends Exception {\n    AgeException(String message) { super(message); }\n}\nclass AgeLoader {\n    static int load(String path) throws FileNotFoundException, AgeException {\n        try (Scanner scan = new Scanner(new File(path), "UTF-8")) {\n            if (!scan.hasNextLine()) throw new AgeException("Неверный возраст");\n            int age;\n            try {\n                age = Integer.parseInt(scan.nextLine().trim());\n            } catch (NumberFormatException error) {\n                throw new AgeException("Неверный возраст");\n            }\n            if (age < 0 || age > 120) throw new AgeException("Неверный возраст");\n            return age;\n        }\n    }\n}'),
    'Тип исключения сообщает вызывающему коду, что именно не удалось: открыть файл или интерпретировать данные. Сигнатура метода описывает оба checked-пути. Scanner закрывается автоматически даже при AgeException.',
    ['catch Exception с одним сообщением потерял бы различие причин.', 'Пустой файл — ошибка данных по этому условию.', 'Return из try-with-resources не отменяет закрытие Scanner.'],
    ['150 и abc дают Неверный возраст.', 'Отсутствующий файл даёт Нет файла.', 'Корректный 19 возвращается как число.'], {files: {'input.txt': '150'}});

  const invalidRows = 'Ali;19;Astana\nDana;x;Almaty\nBadLine\nArman;18;Astana\nA;130;X\n;20;Astana';
  add('p68', 'exceptions', 'Мини-билет: отдельный журнал ошибок', 3, 28,
    'Прочитай input.txt. Корректная запись: ровно три поля имя;возраст;город, непустые имя и город после trim, целый возраст 0–120. Метод RowParser.parse должен возвращать очищенную строку либо выбрасывать checked RowException. Причины проверяй в таком порядке: число полей → пустые имя/город → формат возраста → диапазон. Корректные строки запиши в valid.txt, ошибки — в errors.txt как номерСтроки: причина. Причины: "Поля", "Пустое поле", "Не число", "Диапазон". Оба файла UTF-8. В консоль выведи число корректных и число ошибочных строк через пробел. Ошибку открытия файлов обработай сообщением "Ошибка файла".',
    invalidRows, 'valid.txt:\nAli;19;Astana\nArman;18;Astana\n\nerrors.txt:\n2: Не число\n3: Поля\n5: Диапазон\n6: Пустое поле\n\nКонсоль:\n2 4',
    ['Проверка одной записи должна находиться в отдельном методе с throws RowException.', 'Во внутреннем catch запиши номер строки и сообщение, затем продолжай цикл.', 'Все три ресурса можно объявить в одном try-with-resources. Ошибки входа/выхода отдели от ошибок записей.'],
    main('int good = 0, bad = 0, lineNumber = 0;\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8");\n     PrintWriter valid = new PrintWriter("valid.txt", "UTF-8");\n     PrintWriter errors = new PrintWriter("errors.txt", "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        lineNumber++;\n        try {\n            valid.println(RowParser.parse(line));\n            good++;\n        } catch (RowException error) {\n            errors.println(lineNumber + ": " + error.getMessage());\n            bad++;\n        }\n    }\n    if (scan.ioException() != null || valid.checkError() || errors.checkError()) {\n        System.out.println("Ошибка файла");\n        return;\n    }\n} catch (IOException error) {\n    System.out.println("Ошибка файла");\n    return;\n}\nSystem.out.println(good + " " + bad);', io,
    'class RowException extends Exception {\n    RowException(String message) { super(message); }\n}\nclass RowParser {\n    static String parse(String line) throws RowException {\n        String[] p = line.split(";", -1);\n        if (p.length != 3) throw new RowException("Поля");\n        String name = p[0].trim(), city = p[2].trim();\n        if (name.isEmpty() || city.isEmpty()) throw new RowException("Пустое поле");\n        int age;\n        try {\n            age = Integer.parseInt(p[1].trim());\n        } catch (NumberFormatException error) {\n            throw new RowException("Не число");\n        }\n        if (age < 0 || age > 120) throw new RowException("Диапазон");\n        return name + ";" + age + ";" + city;\n    }\n}'),
    'Парсер отвечает только за одну запись и сообщает о её первой ошибке checked-исключением. Main отвечает за файлы, номера строк и продолжение обработки. PrintWriter обычно запоминает ошибки записи, поэтому используется checkError; Scanner.ioException проверяет зарегистрированную ошибку чтения.',
    ['Номер строки увеличивается для всех строк, включая неверные.', 'split без -1 потерял бы пустое последнее поле.', 'Успешная запись увеличивает good только после успешной проверки.'],
    ['Valid.txt содержит ровно две корректные записи.', 'Номера в errors.txt соответствуют исходному файлу.', 'Ошибка одной строки не прекращает проверку остальных.'], {files: {'input.txt': invalidRows}, stdout: '2 4', outputFiles: {'valid.txt': 'Ali;19;Astana\nArman;18;Astana\n', 'errors.txt': '2: Не число\n3: Поля\n5: Диапазон\n6: Пустое поле\n'}}, ['challenge']);

  window.PRACTICE.push(...tasks);
})();

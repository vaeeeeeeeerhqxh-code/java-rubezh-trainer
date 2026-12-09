/* Учебные задачи. Решения — самостоятельные программы Main.java. */
window.PRACTICE = (() => {
  const java = (body, imports = '', classes = '') => `${imports}${imports ? '\n\n' : ''}public class Main {\n    public static void main(String[] args) throws Exception {\n${body.split('\n').map(line => '        ' + line).join('\n')}\n    }\n}${classes ? '\n\n' + classes : ''}`;
  const fileImports = 'import java.io.File;\nimport java.util.Scanner;';
  const writeImports = fileImports + '\nimport java.io.PrintWriter;';
  const open = 'try (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {';
  const inputRecords = 'Ali;19;Astana\nDana;21;Almaty\nArman;18;Astana';
  const data = [
    {
      id: 'p01', topic: 'strings', title: 'Достать название города', level: 1, minutes: 5,
      prompt: 'Создай строку "City: Almaty". Извлеки название города в отдельную переменную и выведи его. Название города в println вручную не пиши.',
      input: 'City: Almaty', expected: 'Almaty',
      hints: ['Найди индекс буквы A. Индексы начинаются с нуля.', 'substring(начало) возвращает часть строки от начала до конца.', 'После City: стоит один пробел. Начальный индекс названия равен 6.'],
      solution: java('String text = "City: Almaty";\nString city = text.substring(6);\nSystem.out.println(city);'),
      explanation: 'substring(6) создаёт строку из символов начиная с индекса 6. Исходная переменная text продолжает хранить полный текст. В этой задаче известный префикс позволяет использовать фиксированный индекс.',
      pitfalls: ['substring не изменяет исходную строку.', 'Пробел тоже занимает одну позицию.'],
      checks: ['Создана исходная строка.', 'Название получено через substring.', 'В выводе нет City: и лишнего пробела.']
    },
    {
      id: 'p02', topic: 'strings', title: 'Префикс меняется, город остаётся', level: 1, minutes: 7,
      prompt: 'Из строки "Location:    Astana   " извлеки название города без пробелов по краям. Найди двоеточие автоматически. Считай, что в строке есть ровно одно двоеточие.',
      input: 'Location:    Astana   ', expected: 'Astana',
      hints: ['Сначала найди разделитель, затем работай с частью после него.', 'Для поиска нужен indexOf(":"), а для удаления пробелов по краям — trim().', 'Начинай substring с позиции двоеточия плюс 1. Не угадывай число пробелов.'],
      solution: java('String text = "Location:    Astana   ";\nint position = text.indexOf(":");\nString city = text.substring(position + 1).trim();\nSystem.out.println(city);'),
      explanation: 'indexOf возвращает позицию первого двоеточия. Прибавление 1 исключает его из результата. trim удаляет обычные пробелы по краям полученной строки, но сохраняет пробелы внутри названия.',
      pitfalls: ['position + 2 предполагает ровно один пробел и не подходит для произвольного формата.', 'Если разделителя нет, indexOf возвращает -1; здесь его наличие гарантировано условием.'],
      checks: ['Индекс двоеточия найден автоматически.', 'Пробелы по краям удалены.', 'При замене Location на City решение сохраняет смысл.']
    },
    {
      id: 'p03', topic: 'strings', title: 'Только строки с адресом', level: 1, minutes: 8,
      prompt: 'Создай массив из приведённых строк. Выведи города только из строк, начинающихся с "Location:". Убери пробелы вокруг названия. В конце выведи количество найденных городов отдельной строкой.',
      input: 'Location:   Astana\nName: Ali\nLocation: Almaty   \nAge: 19', expected: 'Astana\nAlmaty\n2',
      hints: ['Используй цикл по массиву строк. Счётчик нужен до цикла.', 'startsWith("Location:") проверяет начало строки.', 'Внутри if извлекай город и увеличивай счётчик. Счётчик выводи после цикла.'],
      solution: java('String[] lines = {"Location:   Astana", "Name: Ali",\n                  "Location: Almaty   ", "Age: 19"};\nint count = 0;\nfor (String line : lines) {\n    if (line.startsWith("Location:")) {\n        int position = line.indexOf(":");\n        System.out.println(line.substring(position + 1).trim());\n        count++;\n    }\n}\nSystem.out.println(count);'),
      explanation: 'Цикл for-each по очереди помещает элементы массива в line. Проверка отбирает только адреса. Счётчик объявлен вне цикла, поэтому его значение сохраняется между повторениями.',
      pitfalls: ['else с сообщением не нужен: остальные строки требуется пропускать.', 'Счётчик внутри цикла обнулялся бы на каждой строке.'],
      checks: ['Выводятся только два города.', 'Счётчик увеличивается только внутри if.', 'Итоговый счётчик выводится один раз.']
    },
    {
      id: 'p04', topic: 'strings', title: 'Сколько букв a?', level: 1, minutes: 8,
      prompt: 'В строке "Java and Data" посчитай буквы a без учёта регистра. Пройди по символам циклом; готовую замену строки или регулярные выражения не используй.',
      input: 'Java and Data', expected: '5',
      hints: ['Последний допустимый индекс на один меньше length().', 'charAt(i) возвращает символ. Символ записывается в одинарных кавычках: \'a\'.', 'Можно проверять ch == \'a\' || ch == \'A\'.'],
      solution: java('String text = "Java and Data";\nint count = 0;\nfor (int i = 0; i < text.length(); i++) {\n    char ch = text.charAt(i);\n    if (ch == \'a\' || ch == \'A\') {\n        count++;\n    }\n}\nSystem.out.println(count);'),
      explanation: 'В Java символ имеет тип char, а строка — String. Для двух char можно использовать ==. Условие i < text.length() не позволяет выйти за последний индекс.',
      pitfalls: ['i <= length() приводит к выходу за границы строки.', 'Для char используй одинарные кавычки, для String — двойные.'],
      checks: ['Проверены все символы.', 'Учитываются оба регистра.', 'Результат равен 5.']
    },
    {
      id: 'p05', topic: 'strings', title: 'Гласные в английском тексте', level: 2, minutes: 10,
      prompt: 'Посчитай английские гласные a, e, i, o, u в строке "Education is fun" без учёта регистра. Букву y гласной не считай.',
      input: 'Education is fun', expected: '7',
      hints: ['Сначала приведи текст к одному регистру.', 'Можно хранить набор гласных в строке "aeiou".', 'Если "aeiou".indexOf(ch) не равен -1, символ найден в наборе гласных.'],
      solution: java('String text = "Education is fun".toLowerCase(java.util.Locale.ROOT);\nString vowels = "aeiou";\nint count = 0;\nfor (int i = 0; i < text.length(); i++) {\n    if (vowels.indexOf(text.charAt(i)) != -1) {\n        count++;\n    }\n}\nSystem.out.println(count);'),
      explanation: 'toLowerCase возвращает строку в нижнем регистре; Locale.ROOT делает преобразование независимым от языковых настроек компьютера. indexOf возвращает -1, когда символ не найден.',
      pitfalls: ['Позиция 0 означает, что символ найден. Проверять > 0 ошибочно.', 'Методы изменения регистра не меняют исходный String.'],
      checks: ['Заглавная E учтена.', 'Пробелы не считаются.', 'Результат равен 7.']
    },
    {
      id: 'p06', topic: 'strings', title: 'Развернуть строку циклом', level: 1, minutes: 8,
      prompt: 'Разверни строку "Student" и выведи результат. Используй цикл и charAt. Готовый метод reverse применять нельзя. В условии используются только обычные латинские буквы.',
      input: 'Student', expected: 'tnedutS',
      hints: ['Начни с последнего индекса строки.', 'В цикле индекс должен уменьшаться.', 'Начальное значение i = text.length() - 1, продолжение — i >= 0.'],
      solution: java('String text = "Student";\nStringBuilder reversed = new StringBuilder();\nfor (int i = text.length() - 1; i >= 0; i--) {\n    reversed.append(text.charAt(i));\n}\nSystem.out.println(reversed);'),
      explanation: 'StringBuilder хранит изменяемую последовательность символов. append добавляет символ в конец. Проход от последнего символа к первому создаёт перевёрнутый текст.',
      pitfalls: ['Первый индекс для обратного обхода — length() - 1.', 'Условие i > 0 потеряет первый символ исходной строки.'],
      checks: ['Метод reverse не используется.', 'Первый и последний символы не потеряны.', 'Результат равен tnedutS.']
    },
    {
      id: 'p07', topic: 'strings', title: 'Палиндром без пробелов', level: 2, minutes: 12,
      prompt: 'Проверь, является ли строка "Never odd or even" палиндромом. Игнорируй обычные пробелы и регистр. Других разделителей в строке нет. Выведи YES или NO.',
      input: 'Never odd or even', expected: 'YES',
      hints: ['Перед проверкой нормализуй текст: убери пробелы и приведи к нижнему регистру.', 'Сравнивай первый символ с последним, второй с предпоследним.', 'Для индекса i парный индекс равен length() - 1 - i. Достаточно пройти половину строки.'],
      solution: java('String text = "Never odd or even";\nString clean = text.replace(" ", "").toLowerCase(java.util.Locale.ROOT);\nboolean palindrome = true;\nfor (int i = 0; i < clean.length() / 2; i++) {\n    if (clean.charAt(i) != clean.charAt(clean.length() - 1 - i)) {\n        palindrome = false;\n        break;\n    }\n}\nSystem.out.println(palindrome ? "YES" : "NO");'),
      explanation: 'После нормализации сравниваются симметричные символы. Одного несовпадения достаточно для ответа NO. Пустая нормализованная строка в этом решении считается палиндромом.',
      pitfalls: ['Сравнение исходной строки без удаления пробелов даст другой результат.', 'replace(" ", "") удаляет обычный пробел, а не все возможные пробельные символы.'],
      checks: ['Регистр и обычные пробелы игнорируются.', 'Непалиндром, например Java, даёт NO.', 'Символы сравниваются до середины строки.']
    },
    {
      id: 'p08', topic: 'strings', title: 'Разобрать запись о студенте', level: 1, minutes: 8,
      prompt: 'Разбери строку "Ali;19;Astana" на имя, возраст и город. Выведи имя и город через пробел. На второй строке выведи возраст через год. Формат всегда корректен: три поля, возраст — целое число.',
      input: 'Ali;19;Astana', expected: 'Ali Astana\n20',
      hints: ['split(";") возвращает массив строк.', 'Индексы имени, возраста и города — 0, 1, 2.', 'Integer.parseInt преобразует текст возраста в int; затем можно прибавить 1.'],
      solution: java('String line = "Ali;19;Astana";\nString[] parts = line.split(";");\nint age = Integer.parseInt(parts[1]);\nSystem.out.println(parts[0] + " " + parts[2]);\nSystem.out.println(age + 1);'),
      explanation: 'split делит текст по разделителю. После разделения возраст всё ещё является String: числовое сложение требует Integer.parseInt. Строка "19" + 1 дала бы "191".',
      pitfalls: ['parts[3] не существует: в массиве три элемента с индексами 0, 1, 2.', 'Сложение текста с числом выполняет склеивание.'],
      checks: ['Запись разделена по точке с запятой.', 'Возраст преобразован в число.', 'На второй строке получено 20, а не 191.']
    },
    {
      id: 'p09', topic: 'strings', title: 'Найти все вхождения', level: 2, minutes: 12,
      prompt: 'В строке "bananana" найди все начальные индексы подстроки "ana". Разрешены перекрывающиеся вхождения. Выводи каждый индекс с новой строки.',
      input: 'Текст: bananana\nПодстрока: ana', expected: '1\n3\n5',
      hints: ['У indexOf есть вариант с двумя аргументами: искомая подстрока и начальная позиция поиска.', 'Повторяй поиск, пока результат не равен -1.', 'После найденной позиции продолжай с position + 1, чтобы не пропустить перекрытия.'],
      solution: java('String text = "bananana";\nString target = "ana";\nint position = text.indexOf(target);\nwhile (position != -1) {\n    System.out.println(position);\n    position = text.indexOf(target, position + 1);\n}'),
      explanation: 'Первый поиск находит индекс 1. Следующий стартует с 2 и находит 3, затем с 4 находит 5. Увеличение на длину подстроки пропустило бы перекрывающиеся вхождения.',
      pitfalls: ['Если не изменить начальную позицию, цикл будет находить то же вхождение бесконечно.', 'Условие задачи предполагает непустую искомую подстроку.'],
      checks: ['Выведены индексы 1, 3 и 5.', 'Поиск корректно завершается при -1.', 'Перекрывающиеся вхождения учитываются.']
    },
    {
      id: 'p10', topic: 'strings', title: 'Замена и неизменяемость String', level: 1, minutes: 7,
      prompt: 'Создай строку "Java is hard. Java is useful.". Получи новую строку, заменив все точные вхождения "Java" на "Practice". Выведи сначала исходную, потом новую строку. Исходный текст должен сохраниться.',
      input: 'Java is hard. Java is useful.', expected: 'Java is hard. Java is useful.\nPractice is hard. Practice is useful.',
      hints: ['Для буквальной замены подходит replace.', 'Метод возвращает новую строку.', 'Сохрани результат вызова в другую переменную String.'],
      solution: java('String original = "Java is hard. Java is useful.";\nString changed = original.replace("Java", "Practice");\nSystem.out.println(original);\nSystem.out.println(changed);'),
      explanation: 'String неизменяем: replace возвращает результат, не переписывая символы исходного объекта. Здесь две переменные позволяют отдельно вывести оригинал и изменённый текст.',
      pitfalls: ['Вызов replace без сохранения результата не изменит original.', 'Регистр учитывается: Java и java различаются.'],
      checks: ['Заменены оба вхождения Java.', 'Оригинал выведен без изменений.', 'Используется буквальная замена replace.']
    },
    {
      id: 'p11', topic: 'strings', title: 'Самое длинное слово', level: 2, minutes: 12,
      prompt: 'В строке "  Java   makes coding interesting  " найди самое длинное слово. Слова разделены одним или несколькими пробелами, знаков препинания нет. При одинаковой длине выбери первое. Если строка состоит только из пробелов, выведи "Нет слов".',
      input: '  Java   makes coding interesting  ', expected: 'interesting',
      hints: ['Сначала trim и проверка isEmpty().', 'split("\\s+") разделяет по одному или нескольким пробельным символам.', 'Храни самое длинное слово; обновляй его только при строго большей длине.'],
      solution: java('String text = "  Java   makes coding interesting  ".trim();\nif (text.isEmpty()) {\n    System.out.println("Нет слов");\n    return;\n}\nString[] words = text.split("\\\\s+");\nString longest = words[0];\nfor (String word : words) {\n    if (word.length() > longest.length()) {\n        longest = word;\n    }\n}\nSystem.out.println(longest);'),
      explanation: 'В Java-строке для регулярного выражения обратный слеш экранируется: в коде пишется "\\s+". Проверка пустого текста нужна до разделения. Строгое сравнение длин сохраняет первое слово при равенстве.',
      pitfalls: ['split(" ") создаёт неудобные пустые части при повторных пробелах.', 'Сравнение >= заменит первое равное по длине слово последним.'],
      checks: ['Повторные пробелы обработаны.', 'Пустой текст даёт Нет слов.', 'При равной максимальной длине выбран первый вариант.']
    },
    {
      id: 'p12', topic: 'strings', title: 'Убрать соседние повторы', level: 3, minutes: 15,
      prompt: 'Для строки "aaabbccaa" оставь по одному символу из каждой группы одинаковых соседних символов. Несоседние повторы сохраняй. Решение должно работать и для пустой строки. Используются латинские буквы.',
      input: 'aaabbccaa', expected: 'abca',
      hints: ['Сравнивай текущий символ с предыдущим.', 'Первый символ нужно добавить без сравнения с индексом -1.', 'Добавляй символ, если i == 0 или text.charAt(i) отличается от text.charAt(i - 1).'],
      solution: java('String text = "aaabbccaa";\nStringBuilder result = new StringBuilder();\nfor (int i = 0; i < text.length(); i++) {\n    if (i == 0 || text.charAt(i) != text.charAt(i - 1)) {\n        result.append(text.charAt(i));\n    }\n}\nSystem.out.println(result);'),
      explanation: 'Условие с || вычисляется слева направо. При i == 0 вторая часть не выполняется, поэтому обращения к индексу -1 нет. Последняя группа aa сохраняется как a, хотя a уже встречалась в начале.',
      pitfalls: ['Set удалил бы и несоседние повторы, что не соответствует условию.', 'На пустой строке нельзя заранее вызывать charAt(0).'],
      checks: ['Результат abca, а не abc.', 'Пустая строка не вызывает ошибку.', 'Проверка первого символа исключает индекс -1.']
    },
    {
      id: 'p13', topic: 'files', title: 'Прочитать файл по строкам', level: 1, minutes: 8,
      prompt: 'Создай input.txt с приведённым содержимым в рабочей папке запуска. Прочитай его в UTF-8 и выведи все строки в том же порядке. Используй File и Scanner. Файл не меняй.',
      input: 'Java\nСтроки и файлы\nГотовимся', expected: 'Java\nСтроки и файлы\nГотовимся',
      hints: ['File обозначает путь, а Scanner выполняет чтение.', 'hasNextLine проверяет наличие строки; nextLine читает её.', 'Нужен while (scan.hasNextLine()). Scanner надо закрыть после работы.'],
      solution: java(`${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        System.out.println(line);\n    }\n}`, fileImports),
      explanation: 'Scanner открывает input.txt в рабочей папке запуска. try с ресурсом автоматически вызывает close, даже если внутри возникает исключение. throws Exception в учебной программе передаёт ошибку открытия вызывающей среде; он не исправляет отсутствующий файл.',
      pitfalls: ['File сам по себе не читает содержимое.', 'hasNextLine без nextLine не продвигает чтение дальше.'],
      checks: ['Указана кодировка UTF-8.', 'Каждая строка прочитана один раз.', 'Scanner закрывается.']
    },
    {
      id: 'p14', topic: 'files', title: 'Города из текстового файла', level: 1, minutes: 10,
      prompt: 'Прочитай input.txt. Выведи названия городов из строк, начинающихся точно с "Location:". Удали пробелы по краям названий. Остальные строки пропусти. В конце выведи количество найденных строк.',
      input: 'Location:   Astana\nName: Ali\nLocation: Almaty   \nAge: 19', expected: 'Astana\nAlmaty\n2',
      hints: ['Обработка каждой прочитанной строки совпадает с обработкой элемента массива.', 'Используй startsWith, indexOf, substring и trim.', 'Счётчик увеличивается внутри if, а выводится после while.'],
      solution: java(`int count = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        if (line.startsWith("Location:")) {\n            int position = line.indexOf(":");\n            System.out.println(line.substring(position + 1).trim());\n            count++;\n        }\n    }\n}\nSystem.out.println(count);`, fileImports),
      explanation: 'Файл — источник последовательных строк. Scanner отвечает за чтение, а String за анализ текста. Сообщение для неподходящей строки не выводится, потому что условие требует её пропустить.',
      pitfalls: ['startsWith вызывается у строки line, не у scan.', 'Переменная line доступна только внутри блока, где объявлена.'],
      checks: ['Выведены только Astana и Almaty.', 'Пробелы вокруг названий удалены.', 'В конце выведено 2.']
    },
    {
      id: 'p15', topic: 'files', title: 'Сумма возрастов', level: 1, minutes: 10,
      prompt: 'В input.txt найди строки, начинающиеся с "Age:". Сложи возраста и выведи сумму. После двоеточия может быть несколько пробелов. Все возраста в подходящих строках — корректные неотрицательные целые числа. Если возрастов нет, выведи 0.',
      input: 'Name: Ali\nAge: 19\nName: Dana\nAge:   21\nAge: 18', expected: '58',
      hints: ['Сумму объяви до цикла со значением 0.', 'После извлечения текста возраста нужен Integer.parseInt.', 'К сумме добавляй числовой возраст только внутри if для Age:.'],
      solution: java(`int sum = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        if (line.startsWith("Age:")) {\n            String value = line.substring(line.indexOf(":") + 1).trim();\n            sum += Integer.parseInt(value);\n        }\n    }\n}\nSystem.out.println(sum);`, fileImports),
      explanation: 'После чтения возраст хранится как текст. trim убирает пробелы, а parseInt превращает оставшиеся цифры в int. Сумма остаётся 0, если подходящих строк нет.',
      pitfalls: ['Прибавление String к String склеивает текст, а не складывает возраста.', 'Повторное объявление sum внутри цикла теряет накопленное значение.'],
      checks: ['Возраст преобразован в int.', 'Имена не участвуют в сумме.', 'На файле без Age: получается 0.']
    },
    {
      id: 'p16', topic: 'files', title: 'Средний возраст и пустой файл', level: 2, minutes: 12,
      prompt: 'Прочитай записи input.txt формата имя;возраст;город. Найди средний возраст всех людей. Выведи ровно две цифры после точки. Если файл пустой, выведи "Нет данных". Непустые записи корректны и не содержат лишних пробелов.',
      input: inputRecords, expected: '19.33',
      hints: ['Нужны сумма возрастов и количество записей.', 'Среднее вычисляется после чтения всего файла.', 'Перед делением проверь count > 0; используй (double) sum / count и printf с Locale.US.'],
      solution: java(`int sum = 0;\nint count = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";");\n        sum += Integer.parseInt(parts[1]);\n        count++;\n    }\n}\nif (count == 0) {\n    System.out.println("Нет данных");\n} else {\n    double average = (double) sum / count;\n    System.out.printf(java.util.Locale.US, "%.2f%n", average);\n}`, fileImports),
      explanation: 'Без приведения к double деление двух int отбросит дробную часть. Формат %.2f выводит два знака после десятичного разделителя, Locale.US выбирает точку. В пустом файле деление не выполняется.',
      pitfalls: ['double average = sum / count всё равно сначала выполнит целочисленное деление.', 'Количество нужно проверять до деления.'],
      checks: ['Результат 19.33, не 19.00.', 'Пустой файл даёт Нет данных.', 'Сумма и счётчик объявлены до цикла.']
    },
    {
      id: 'p17', topic: 'files', title: 'Два условия для отбора', level: 1, minutes: 10,
      prompt: 'Прочитай input.txt формата имя;возраст;город и выведи только имена людей из Astana, которым не меньше 19 лет. Если никто не подходит, выведи "Не найдено" один раз. Записи корректны, регистр и написание города точные.',
      input: inputRecords, expected: 'Ali',
      hints: ['Для текстового равенства нужен equals, для двух одновременных условий — &&.', 'Храни количество подходящих людей.', 'Проверку count == 0 выполняй после цикла, когда прочитан весь файл.'],
      solution: java(`int count = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";");\n        int age = Integer.parseInt(parts[1]);\n        if (age >= 19 && parts[2].equals("Astana")) {\n            System.out.println(parts[0]);\n            count++;\n        }\n    }\n}\nif (count == 0) {\n    System.out.println("Не найдено");\n}`, fileImports),
      explanation: '&& требует выполнения обоих условий. Одна неподходящая строка ещё не означает, что во всём файле никого нет, поэтому проверка отсутствия результата стоит после цикла.',
      pitfalls: ['== для String сравнивает ссылки, а не текст.', 'else внутри цикла выводил бы Не найдено для каждого неподходящего человека.'],
      checks: ['Dana не проходит по городу.', 'Arman не проходит по возрасту.', 'На пустом файле сообщение выводится ровно один раз.']
    },
    {
      id: 'p18', topic: 'files', title: 'Самый младший из Astana', level: 2, minutes: 14,
      prompt: 'В input.txt найди самого младшего человека из Astana. Выведи имя и возраст через пробел. При одинаковом минимальном возрасте выбери первого в файле. Если подходящих людей нет, выведи "Не найдено". Возраста — целые числа от 0 до 120, записи корректны.',
      input: inputRecords, expected: 'Arman 18',
      hints: ['Минимум можно начать с Integer.MAX_VALUE. Имя сохраняй в отдельной переменной вне цикла.', 'Обновляй минимум и имя вместе, только если город подходит и возраст меньше текущего минимума.', 'Вывод результата должен быть после цикла. Неизменённый Integer.MAX_VALUE означает, что никого не нашли.'],
      solution: java(`int min = Integer.MAX_VALUE;\nString name = "";\n${open}\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";");\n        int age = Integer.parseInt(parts[1]);\n        if (parts[2].equals("Astana") && age < min) {\n            min = age;\n            name = parts[0];\n        }\n    }\n}\nif (min == Integer.MAX_VALUE) {\n    System.out.println("Не найдено");\n} else {\n    System.out.println(name + " " + min);\n}`, fileImports),
      explanation: 'Каждая подходящая запись сравнивается с лучшим найденным результатом. Строгое < сохраняет первого человека при равенстве. Имя и минимум объявлены до цикла, чтобы быть доступны после него.',
      pitfalls: ['Вывод внутри if покажет все промежуточные рекорды.', 'Начальный минимум 0 не подходит для неотрицательных возрастов.'],
      checks: ['Выводится один итоговый человек.', 'При равных возрастах остаётся первый.', 'Отсутствие людей из Astana обработано.']
    },
    {
      id: 'p19', topic: 'files', title: 'Отобрать и записать в файл', level: 2, minutes: 14,
      prompt: 'Из input.txt выбери всех людей из Astana возрастом от 18 до 20 лет включительно. Запиши имя и возраст каждого в output.txt в UTF-8, по одной записи на строку. В консоль выведи количество. Если никто не подходит, запиши в output.txt "Не найдено". Существующий output.txt разрешено перезаписать; записи входного файла корректны.',
      input: inputRecords, expected: 'output.txt:\nAli 19\nArman 18\n\nКонсоль:\n2',
      hints: ['Scanner читает input.txt, PrintWriter записывает output.txt.', 'Записывай каждого подходящего человека внутри if, не после цикла.', 'После цикла проверь счётчик. PrintWriter должен быть закрыт для завершения записи.'],
      solution: java('int count = 0;\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8");\n     PrintWriter writer = new PrintWriter("output.txt", "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";");\n        int age = Integer.parseInt(parts[1]);\n        if (age >= 18 && age <= 20 && parts[2].equals("Astana")) {\n            writer.println(parts[0] + " " + age);\n            count++;\n        }\n    }\n    if (count == 0) {\n        writer.println("Не найдено");\n    }\n}\nSystem.out.println(count);', writeImports),
      explanation: 'try с двумя ресурсами закрывает и Scanner, и PrintWriter. Запись стоит внутри фильтра, потому что нужны все подходящие люди. Проверка отсутствия результатов выполняется после чтения.',
      pitfalls: ['new PrintWriter перезаписывает существующий файл.', 'writer.println() без аргумента записывает пустую строку.'],
      checks: ['Возраст 18 и возраст 20 включены в диапазон.', 'В output.txt сохранены все совпадения.', 'Количество выводится в консоль, а не вместо записей в файл.']
    },
    {
      id: 'p20', topic: 'files', title: 'Пустые и непустые строки', level: 1, minutes: 10,
      prompt: 'Посчитай в input.txt общее число строк и число непустых строк. Строка из обычных пробелов считается пустой. Выведи два количества с новой строки: сначала всего, потом непустых. В примере между Java и Files есть строка из трёх пробелов.',
      input: 'Java\n   \nFiles', expected: '3\n2',
      hints: ['Нужны два счётчика перед циклом.', 'Счётчик всех строк увеличивается при каждом nextLine.', 'line.trim().isEmpty() позволяет проверить пустую строку или строку из пробелов.'],
      solution: java(`int total = 0;\nint nonEmpty = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        total++;\n        if (!line.trim().isEmpty()) {\n            nonEmpty++;\n        }\n    }\n}\nSystem.out.println(total);\nSystem.out.println(nonEmpty);`, fileImports),
      explanation: 'hasNextLine позволяет прочитать и пустую строку. trim удаляет обычные пробелы по краям; isEmpty проверяет, остался ли текст. ! означает логическое отрицание.',
      pitfalls: ['hasNext пропускает пробельные разделители и не подходит для точного подсчёта строк.', 'Пустой файл содержит 0 строк.'],
      checks: ['Пробельная строка входит в общее количество.', 'Пробельная строка не входит в непустые.', 'Пустой файл даёт 0 и 0.']
    },
    {
      id: 'p21', topic: 'files', title: 'Самая длинная строка файла', level: 2, minutes: 12,
      prompt: 'Найди самую длинную строку input.txt с учётом пробелов. При равной длине выбери первую. Выведи саму строку, затем её длину. Если файл пуст, выведи "Нет строк". Вход содержит обычные буквы, цифры и пробелы.',
      input: 'Java\nFiles and strings\nCode', expected: 'Files and strings\n17',
      hints: ['Нужно различать пустой файл и файл с одной пустой строкой.', 'Начальный рекорд длины можно сделать -1.', 'Сохраняй строку только при длине строго больше рекорда; проверяй результат после цикла.'],
      solution: java(`int maxLength = -1;\nString longest = "";\n${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine();\n        if (line.length() > maxLength) {\n            maxLength = line.length();\n            longest = line;\n        }\n    }\n}\nif (maxLength == -1) {\n    System.out.println("Нет строк");\n} else {\n    System.out.println(longest);\n    System.out.println(maxLength);\n}`, fileImports),
      explanation: 'Длина -1 невозможна для строки, поэтому это удобный признак отсутствия данных. Пустая строка имеет длину 0 и может стать корректным результатом. Пробелы сохраняются и учитываются.',
      pitfalls: ['trim изменил бы длину и нарушил условие.', 'Проверка longest.isEmpty() не различает пустой файл и найденную пустую строку.'],
      checks: ['Пробелы входят в длину.', 'При равенстве выбрана первая строка.', 'Пустой файл обработан отдельно.']
    },
    {
      id: 'p22', topic: 'files', title: 'Слово Java во всём файле', level: 2, minutes: 14,
      prompt: 'Посчитай слово Java в input.txt без учёта регистра. Слова состоят из латинских букв и разделены пробелами или табуляцией; знаков препинания нет. Пустые строки допустимы. Слова JavaScript и javac не учитывай.',
      input: 'Java is useful\njava JAVA JavaScript\njavac', expected: '3',
      hints: ['Читай по строкам и внутри каждой строки перебирай слова.', 'После trim пропусти пустую строку; для разделения используй split("\\s+").', 'Сравнивай каждое слово через equalsIgnoreCase("Java").'],
      solution: java(`int count = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String line = scan.nextLine().trim();\n        if (line.isEmpty()) {\n            continue;\n        }\n        String[] words = line.split("\\\\s+");\n        for (String word : words) {\n            if (word.equalsIgnoreCase("Java")) {\n                count++;\n            }\n        }\n    }\n}\nSystem.out.println(count);`, fileImports),
      explanation: 'Внешний цикл читает строки, внутренний — слова текущей строки. equalsIgnoreCase сравнивает целые слова независимо от регистра. contains посчитал бы JavaScript, что здесь запрещено.',
      pitfalls: ['Поиск подстроки не равен поиску отдельного слова.', 'В Java-коде для регулярного выражения нужен двойной обратный слеш: "\\s+".'],
      checks: ['Java, java и JAVA учтены.', 'JavaScript и javac не учтены.', 'Пустая строка не мешает чтению следующей.']
    },
    {
      id: 'p23', topic: 'files', title: 'Не упасть на испорченной записи', level: 3, minutes: 18,
      prompt: 'Прочитай записи input.txt формата имя;возраст;город. Запись корректна, если полей ровно три, имя и город непусты после trim, а возраст — целое число от 0 до 120. Плохие записи пропускай. Выведи количество корректных записей. Лишние пробелы вокруг полей разрешены.',
      input: 'Ali;19;Astana\nDana;abc;Almaty\nArman;18;Astana\nBad;25;\nNoFields\nA;121;Astana', expected: '2',
      hints: ['Сначала проверь число полей, потом обращайся к parts[1] и parts[2].', 'split(";", -1) сохраняет пустое последнее поле.', 'Integer.parseInt может выбросить NumberFormatException. Перехвати её и перейди к следующей строке.'],
      solution: java(`int count = 0;\n${open}\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";", -1);\n        if (parts.length != 3) {\n            continue;\n        }\n        String name = parts[0].trim();\n        String city = parts[2].trim();\n        if (name.isEmpty() || city.isEmpty()) {\n            continue;\n        }\n        try {\n            int age = Integer.parseInt(parts[1].trim());\n            if (age >= 0 && age <= 120) {\n                count++;\n            }\n        } catch (NumberFormatException error) {\n            // Некорректный возраст: следующая строка файла.\n        }\n    }\n}\nSystem.out.println(count);`, fileImports),
      explanation: 'Проверка структуры защищает от отсутствующих индексов. NumberFormatException возникает, если текст не представим как int. Локальный catch пропускает только испорченный возраст; чтение остальных записей продолжается.',
      pitfalls: ['catch вокруг всего while завершил бы обработку после первой ошибки.', 'split без -1 отбрасывает пустые поля в конце.'],
      checks: ['Неверное число полей не приводит к обращению за границы.', 'Некорректный возраст не останавливает весь файл.', 'Пустой город и возраст 121 отклонены.']
    },
    {
      id: 'p24', topic: 'files', title: 'Мини-билет: отчёт по городу', level: 3, minutes: 20,
      prompt: 'Прочитай input.txt с корректными записями имя;возраст;город. Для людей из Astana найди количество, средний возраст и самого старшего. Сохрани отчёт в output.txt в UTF-8: количество; среднее с двумя знаками после точки; имя и возраст старшего — каждое на новой строке. При равном максимуме выбери первого. Если совпадений нет, запиши только "Не найдено". Возраста от 0 до 120.',
      input: inputRecords, expected: 'output.txt:\n2\n18.50\nAli 19',
      hints: ['До цикла нужны count, sum, max и имя старшего.', 'Внутри фильтра города накапливай сумму и количество, отдельно обновляй максимум.', 'Отчёт записывай после полного чтения. Для среднего нужно вещественное деление, для максимума — строгое >.'],
      solution: java('int count = 0;\nint sum = 0;\nint max = -1;\nString oldest = "";\ntry (Scanner scan = new Scanner(new File("input.txt"), "UTF-8")) {\n    while (scan.hasNextLine()) {\n        String[] parts = scan.nextLine().split(";");\n        if (parts[2].equals("Astana")) {\n            int age = Integer.parseInt(parts[1]);\n            count++;\n            sum += age;\n            if (age > max) {\n                max = age;\n                oldest = parts[0];\n            }\n        }\n    }\n}\ntry (PrintWriter writer = new PrintWriter("output.txt", "UTF-8")) {\n    if (count == 0) {\n        writer.println("Не найдено");\n    } else {\n        writer.println(count);\n        writer.printf(java.util.Locale.US, "%.2f%n", (double) sum / count);\n        writer.println(oldest + " " + max);\n    }\n}', writeImports),
      explanation: 'Все показатели считаются за один проход. Начальный максимум -1 подходит, потому что допустимые возраста неотрицательны. Файл результата открывается после чтения, и вывод содержит только итоговые значения.',
      pitfalls: ['Среднее всех людей вместо жителей Astana даст неверный отчёт.', 'Вывод максимума в цикле сохраняет промежуточные рекорды.'],
      checks: ['Отчёт содержит 2, 18.50 и Ali 19.', 'Пустой файл или другой город даёт Не найдено.', 'Оба файла корректно закрыты.']
    },
    {
      id: 'p25', topic: 'collections', title: 'Уникальные города по порядку', level: 1, minutes: 10,
      prompt: 'Из массива городов Astana, Almaty, Astana, Shymkent, Almaty получи уникальные названия в порядке первого появления. Выведи каждое с новой строки. Используй коллекцию Set подходящего вида.',
      input: 'Astana, Almaty, Astana, Shymkent, Almaty', expected: 'Astana\nAlmaty\nShymkent',
      hints: ['Set хранит уникальные элементы.', 'HashSet не обещает порядок добавления.', 'LinkedHashSet сохраняет порядок первого добавления.'],
      solution: java('String[] cities = {"Astana", "Almaty", "Astana", "Shymkent", "Almaty"};\nSet<String> unique = new LinkedHashSet<>();\nfor (String city : cities) {\n    unique.add(city);\n}\nfor (String city : unique) {\n    System.out.println(city);\n}', 'import java.util.Set;\nimport java.util.LinkedHashSet;'),
      explanation: 'Повторное add того же текста не создаёт дополнительный элемент Set. LinkedHashSet сочетает уникальность с сохранением порядка вставки. Для String равенство определяется содержимым.',
      pitfalls: ['HashSet может вывести элементы в другом порядке.', 'TreeSet отсортирует города вместо сохранения исходного порядка.'],
      checks: ['Каждый город выведен один раз.', 'Порядок Astana, Almaty, Shymkent сохранён.', 'Использован LinkedHashSet.']
    },
    {
      id: 'p26', topic: 'collections', title: 'Сортировка списка оценок', level: 1, minutes: 10,
      prompt: 'Создай ArrayList с оценками 70, 45, 90, 70, 60. Удали все оценки ниже 50 и отсортируй оставшиеся по возрастанию. Выведи список. Одинаковые оценки должны сохраниться.',
      input: '70, 45, 90, 70, 60', expected: '[60, 70, 70, 90]',
      hints: ['List сохраняет повторяющиеся элементы.', 'Удалять по индексам удобно с конца списка к началу.', 'Collections.sort сортирует список по возрастанию.'],
      solution: java('List<Integer> scores = new ArrayList<>(Arrays.asList(70, 45, 90, 70, 60));\nfor (int i = scores.size() - 1; i >= 0; i--) {\n    if (scores.get(i) < 50) {\n        scores.remove(i);\n    }\n}\nCollections.sort(scores);\nSystem.out.println(scores);', 'import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.Collections;\nimport java.util.List;'),
      explanation: 'Обход с конца позволяет удалять элементы без пропуска соседей: ещё не обработанные меньшие индексы не сдвигаются. Для списка объектов Integer используется обёртка, потому что generics не принимает примитив int.',
      pitfalls: ['Удаление из ArrayList в for-each может привести к ConcurrentModificationException.', 'Set убрал бы повторную оценку 70.'],
      checks: ['45 удалена.', 'Обе оценки 70 сохранены.', 'Оставшиеся значения отсортированы.']
    },
    {
      id: 'p27', topic: 'collections', title: 'Частота слов через Map', level: 2, minutes: 15,
      prompt: 'Посчитай частоту слов в строке "java code java file code java". Выведи пары слово количество по алфавиту. Слова уже в нижнем регистре и разделены одним пробелом. Используй Map.',
      input: 'java code java file code java', expected: 'code 2\nfile 1\njava 3',
      hints: ['Ключ Map — слово, значение — количество.', 'getOrDefault(word, 0) даёт 0 для ещё не встречавшегося слова.', 'TreeMap хранит ключи в естественном отсортированном порядке.'],
      solution: java('String text = "java code java file code java";\nMap<String, Integer> counts = new TreeMap<>();\nfor (String word : text.split(" ")) {\n    counts.put(word, counts.getOrDefault(word, 0) + 1);\n}\nfor (Map.Entry<String, Integer> entry : counts.entrySet()) {\n    System.out.println(entry.getKey() + " " + entry.getValue());\n}', 'import java.util.Map;\nimport java.util.TreeMap;'),
      explanation: 'Каждому ключу соответствует одно текущее значение. put для существующего слова заменяет его количество увеличенным значением. TreeMap делает порядок вывода определённым.',
      pitfalls: ['put(word, 1) каждый раз сбрасывает счётчик слова.', 'HashMap не гарантирует алфавитный порядок.'],
      checks: ['Для java получено 3.', 'Ключи расположены по алфавиту.', 'Повторное слово увеличивает прежнее количество.']
    },
    {
      id: 'p28', topic: 'collections', title: 'Удалить значение, а не индекс', level: 2, minutes: 12,
      prompt: 'Создай ArrayList из 1, 2, 1, 3, 1. Удали только первое вхождение значения 1, затем добавь 9 в начало списка. Выведи результат. Используй методы List, не создавай итоговый список вручную.',
      input: '1, 2, 1, 3, 1', expected: '[9, 2, 1, 3, 1]',
      hints: ['У List есть remove(int index) и remove(Object value).', 'remove(1) удалит элемент с индексом 1.', 'Integer.valueOf(1) позволяет выбрать удаление по значению; add(0, 9) вставляет в начало.'],
      solution: java('List<Integer> numbers = new ArrayList<>(Arrays.asList(1, 2, 1, 3, 1));\nnumbers.remove(Integer.valueOf(1));\nnumbers.add(0, 9);\nSystem.out.println(numbers);', 'import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;'),
      explanation: 'Перегруженные методы remove выбираются по типу аргумента. Примитив int означает индекс, объект Integer подходит для удаления первого равного значения. После удаления остальные единицы остаются.',
      pitfalls: ['remove(1) в исходном списке удалит число 2.', 'removeIf удалил бы все единицы, а нужна только первая.'],
      checks: ['Число 2 осталось.', 'В списке осталось две единицы.', '9 находится в начале.']
    },
    {
      id: 'p29', topic: 'oop', title: 'Класс Product и общая стоимость', level: 1, minutes: 15,
      prompt: 'Создай класс Product с закрытыми полями name (String), price (int) и quantity (int), конструктором, getter для имени и методом totalPrice(). Цена и количество в этой задаче неотрицательны. В main создай Book по цене 1200 в количестве 3 и выведи имя и общую стоимость.',
      input: 'Book, price = 1200, quantity = 3', expected: 'Book 3600',
      hints: ['private закрывает прямой доступ к полям из Main.', 'Конструктор называется Product и не имеет возвращаемого типа.', 'totalPrice возвращает price * quantity; this помогает различать поле и параметр конструктора.'],
      solution: java('Product product = new Product("Book", 1200, 3);\nSystem.out.println(product.getName() + " " + product.totalPrice());', '', 'class Product {\n    private String name;\n    private int price;\n    private int quantity;\n\n    Product(String name, int price, int quantity) {\n        this.name = name;\n        this.price = price;\n        this.quantity = quantity;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public int totalPrice() {\n        return price * quantity;\n    }\n}'),
      explanation: 'Product объединяет данные и поведение объекта. Конструктор задаёт начальные значения, а методы предоставляют доступные действия. В одном Main.java только класс Main объявлен public.',
      pitfalls: ['void Product(...) будет методом, а не конструктором.', 'name = name без this не присвоит поле, если параметр имеет то же имя.'],
      checks: ['Поля объявлены private.', 'Конструктор задаёт все три поля.', 'totalPrice вычисляет стоимость из полей.']
    },
    {
      id: 'p30', topic: 'oop', title: 'Один интерфейс — две фигуры', level: 2, minutes: 18,
      prompt: 'Создай интерфейс Shape с методом double area(). Реализуй Rectangle с шириной и высотой, а также Square со стороной. Через массив Shape[] выведи площади прямоугольника 3×4 и квадрата со стороной 5. Используй конструкторы и переопределение метода.',
      input: 'Rectangle(3, 4), Square(5)', expected: '12.0\n25.0',
      hints: ['Класс реализует интерфейс через implements.', 'Метод интерфейса area должен быть реализован как public.', 'В массиве Shape[] могут храниться объекты разных классов, реализующих Shape.'],
      solution: java('Shape[] shapes = {new Rectangle(3, 4), new Square(5)};\nfor (Shape shape : shapes) {\n    System.out.println(shape.area());\n}', '', 'interface Shape {\n    double area();\n}\n\nclass Rectangle implements Shape {\n    private double width;\n    private double height;\n\n    Rectangle(double width, double height) {\n        this.width = width;\n        this.height = height;\n    }\n\n    @Override\n    public double area() {\n        return width * height;\n    }\n}\n\nclass Square implements Shape {\n    private double side;\n\n    Square(double side) {\n        this.side = side;\n    }\n\n    @Override\n    public double area() {\n        return side * side;\n    }\n}'),
      explanation: 'Интерфейс задаёт общее действие area. Переменная типа Shape может ссылаться на Rectangle или Square. При вызове area выполняется реализация фактического объекта — это полиморфизм.',
      pitfalls: ['У метода интерфейса доступ public; при реализации нельзя сделать доступ более узким.', 'new Shape() невозможен без конкретной реализации.'],
      checks: ['Оба класса реализуют Shape.', 'В main используется общий массив Shape[].', 'Площади получены вызовом area, а не записаны константами.']
    },
    {
      id: 'p31', topic: 'oop', title: 'Абстрактный класс и общий код', level: 2, minutes: 18,
      prompt: 'Создай abstract class Animal с полем name, конструктором, обычным методом getName() и абстрактным методом sound(). Классы Cat и Dog должны наследоваться от Animal и возвращать "Meow" и "Woof". Через Animal[] выведи имя и звук кота Tom и собаки Rex.',
      input: 'Cat("Tom"), Dog("Rex")', expected: 'Tom Meow\nRex Woof',
      hints: ['abstract class может содержать и готовые методы, и методы без реализации.', 'Конструктор дочернего класса вызывает super(name).', 'sound переопределяется в каждом конкретном классе; getName можно унаследовать.'],
      solution: java('Animal[] animals = {new Cat("Tom"), new Dog("Rex")};\nfor (Animal animal : animals) {\n    System.out.println(animal.getName() + " " + animal.sound());\n}', '', 'abstract class Animal {\n    private String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public abstract String sound();\n}\n\nclass Cat extends Animal {\n    Cat(String name) {\n        super(name);\n    }\n\n    @Override\n    public String sound() {\n        return "Meow";\n    }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n    }\n\n    @Override\n    public String sound() {\n        return "Woof";\n    }\n}'),
      explanation: 'Базовый класс хранит общее состояние и готовый getter. Конкретные животные задают собственную реализацию звука. Abstract запрещает непосредственное создание Animal, но разрешает использовать этот тип для ссылок.',
      pitfalls: ['Конструктор базового класса не наследуется: дочерний вызывает его через super.', 'Конкретный класс обязан реализовать унаследованные абстрактные методы.'],
      checks: ['Имя хранится в Animal, без дублирования в Cat и Dog.', 'Дочерние конструкторы вызывают super(name).', 'Звук выбирается по типу фактического объекта.']
    },
    {
      id: 'p32', topic: 'oop', title: 'Перегрузить метод, не запутаться', level: 2, minutes: 15,
      prompt: 'Создай класс Calculator с двумя перегруженными методами add: один принимает два int и возвращает int, другой принимает два double и возвращает double. Оба складывают аргументы. В main создай Calculator и выведи результаты add(2, 3) и add(2.5, 3.0).',
      input: 'add(2, 3)\nadd(2.5, 3.0)', expected: '5\n5.5',
      hints: ['Перегрузка означает одинаковое имя при разных списках параметров.', 'Различия только возвращаемого типа недостаточно.', 'Для целых аргументов подойдёт версия int, для дробных — версия double.'],
      solution: java('Calculator calculator = new Calculator();\nSystem.out.println(calculator.add(2, 3));\nSystem.out.println(calculator.add(2.5, 3.0));', '', 'class Calculator {\n    public int add(int a, int b) {\n        return a + b;\n    }\n\n    public double add(double a, double b) {\n        return a + b;\n    }\n}'),
      explanation: 'Компилятор выбирает перегруженный метод по доступным сигнатурам и типам аргументов. Переопределение — другое понятие: дочерний класс меняет реализацию унаследованного метода с совместимой сигнатурой.',
      pitfalls: ['Два add(int, int), отличающиеся только возвращаемым типом, недопустимы.', 'Перегрузка не требует наследования.'],
      checks: ['Созданы две разные сигнатуры add.', 'Результаты 5 и 5.5.', 'Можно объяснить отличие перегрузки от переопределения.']
    }
  ];
  return data;
})();

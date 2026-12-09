/* Дополнительная практика: коллекции и объектная модель. */
(() => {
const exercises = [
{
 id:'p69', topic:'collections', title:'Слова: частота в порядке появления', level:2, minutes:15,
 prompt:'Дана строка "Java file JAVA code file test". Без учёта регистра посчитай частоту каждого слова. Выведи слова в порядке первого появления, каждое с количеством. Между словами один пробел; знаков препинания нет. Используй Map и не сортируй результат.',
 input:'Java file JAVA code file test', expected:'java 2\nfile 2\ncode 1\ntest 1',
 hints:['Сначала приведи текст к нижнему регистру и раздели на слова.','LinkedHashMap хранит ключи в порядке первого добавления. getOrDefault помогает получить прежний счётчик.','Для каждого слова положи старое количество + 1. После обработки обойди entrySet().'],
 solution:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        String text = "Java file JAVA code file test";
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (String word : text.toLowerCase(Locale.ROOT).split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            System.out.println(entry.getKey() + " " + entry.getValue());
        }
    }
}`,
 explanation:'Ключ — слово, значение — число его появлений. Повторный put обновляет значение и не меняет порядок вставки LinkedHashMap. Locale.ROOT делает приведение регистра независимым от настроек компьютера.',
 pitfalls:['HashMap не гарантирует порядок вывода.','put(word, 1) при каждом повторе теряет накопленное количество.','Без приведения регистра Java и JAVA станут разными ключами.'],
 checks:['Одинаковые слова с разным регистром объединены.','Порядок соответствует первому появлению.','Счётчики суммарно дают 6.'],
 test:{files:{},stdin:'',stdout:'java 2\nfile 2\ncode 1\ntest 1\n',outputFiles:{}}
},
{
 id:'p70', topic:'collections', title:'Итоги продаж по городам', level:2, minutes:18,
 prompt:'Обработай массив записей формата город;сумма: "Astana;1200", "Almaty;800", "Astana;500", "Shymkent;300", "Almaty;200". Сложи суммы отдельно для каждого города и выведи итоги по алфавиту. Все записи корректны; суммы и итоговые значения помещаются в int.',
 input:'Astana;1200\nAlmaty;800\nAstana;500\nShymkent;300\nAlmaty;200', expected:'Almaty 1000\nAstana 1700\nShymkent 300',
 hints:['В Map ключом будет город, значением — накопленная сумма.','Разделяй запись через split(";") и преобразуй вторую часть в int. TreeMap упорядочивает ключи.','Для каждой записи прибавляй сумму к getOrDefault(city, 0), затем выводи пары из entrySet().'],
 solution:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        String[] records = {"Astana;1200", "Almaty;800", "Astana;500",
                            "Shymkent;300", "Almaty;200"};
        Map<String, Integer> totals = new TreeMap<>();
        for (String record : records) {
            String[] parts = record.split(";");
            String city = parts[0];
            int amount = Integer.parseInt(parts[1]);
            totals.put(city, totals.getOrDefault(city, 0) + amount);
        }
        for (Map.Entry<String, Integer> entry : totals.entrySet()) {
            System.out.println(entry.getKey() + " " + entry.getValue());
        }
    }
}`,
 explanation:'Для каждого ключа хранится отдельный накопитель. TreeMap обходит строковые ключи в естественном порядке; для данных латинских названий это нужный алфавитный порядок.',
 pitfalls:['Одна общая sum без Map смешает все города.','Количество записей города отличается от суммы продаж.','put(city, amount) заменит прежний итог вместо сложения.'],
 checks:['Все пять записей учтены.','Повторяющиеся города объединены.','Вывод отсортирован по названию города.'],
 test:{files:{},stdin:'',stdout:'Almaty 1000\nAstana 1700\nShymkent 300\n',outputFiles:{}}
},
{
 id:'p71', topic:'collections', title:'Рейтинг с правилом для равных баллов', level:3, minutes:20,
 prompt:'Создай класс Student с именем и баллом. В список добавь Dana 90, Ali 75, Arman 90 и Bek 75. Отсортируй по убыванию балла, а при равных баллах — по имени по возрастанию. Используй Comparator. Выведи имя и балл каждого студента.',
 input:'Dana 90\nAli 75\nArman 90\nBek 75', expected:'Arman 90\nDana 90\nAli 75\nBek 75',
 hints:['Сначала сравниваются баллы. Имена нужны только при равенстве баллов.','Comparator.comparingInt строит сравнение чисел; reversed меняет направление.','После reversed для баллов добавь thenComparing для имени. Не переворачивай весь итоговый компаратор.'],
 solution:`import java.util.*;
class Student {
    final String name;
    final int score;
    Student(String name, int score) {
        this.name = name;
        this.score = score;
    }
}
public class Main {
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>();
        students.add(new Student("Dana", 90));
        students.add(new Student("Ali", 75));
        students.add(new Student("Arman", 90));
        students.add(new Student("Bek", 75));
        students.sort(Comparator.comparingInt((Student s) -> s.score)
                .reversed().thenComparing(s -> s.name));
        for (Student s : students) {
            System.out.println(s.name + " " + s.score);
        }
    }
}`,
 explanation:'Компараторы применяются последовательно: сначала больший балл идёт раньше, при равенстве используется имя. reversed вызывается до thenComparing, чтобы изменить только направление сравнения баллов.',
 pitfalls:['reversed в самом конце перевернёт также алфавитный порядок имён.','Сортировка только по баллам не выполняет правило для равенства.','Вычитание баллов в компараторе для произвольных int может переполниться.'],
 checks:['90 идёт перед 75.','В каждой группе имена идут по алфавиту.','Правило задано компаратором, а не вручную переставленными объектами.'],
 test:{files:{},stdin:'',stdout:'Arman 90\nDana 90\nAli 75\nBek 75\n',outputFiles:{}}
},
{
 id:'p72', topic:'collections', title:'Удаление во время обхода Iterator', level:2, minutes:15,
 prompt:'Создай изменяемый список ["a", "java", "", "go", "files", "xy"]. Через явный Iterator удали строки длиной меньше трёх. Не используй removeIf и не создавай новый список. Выведи оставшийся список.',
 input:'[a, java, "", go, files, xy]', expected:'[java, files]',
 hints:['Для обхода получи list.iterator().','Iterator имеет hasNext(), next() и remove(). remove удаляет последний элемент, возвращённый next().','Проверяй длину очередной строки и вызывай iterator.remove(), а не list.remove().'],
 solution:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(Arrays.asList("a", "java", "", "go", "files", "xy"));
        Iterator<String> iterator = words.iterator();
        while (iterator.hasNext()) {
            String word = iterator.next();
            if (word.length() < 3) {
                iterator.remove();
            }
        }
        System.out.println(words);
    }
}`,
 explanation:'Удаление через тот же Iterator согласовано с его обходом. Прямое структурное изменение списка во время такого обхода может привести к ConcurrentModificationException. Список создан как ArrayList, потому что список Arrays.asList сам по себе не поддерживает удаление элементов.',
 pitfalls:['Нельзя вызывать remove до первого next.','Удаление через words.remove нарушает правила обхода итератором.','Arrays.asList без обёртки ArrayList имеет фиксированный размер.'],
 checks:['Удалена также пустая строка.','Оставшиеся элементы сохраняют порядок.','Используется именно iterator.remove().'],
 test:{files:{},stdin:'',stdout:'[java, files]\n',outputFiles:{}}
},
{
 id:'p73', topic:'collections', title:'Очередь и стек из ArrayDeque', level:2, minutes:18,
 prompt:'Создай две отдельные коллекции ArrayDeque<String>. В первую добавь Ali, Dana, Arman как в очередь, во вторую — те же имена как в стек в том же порядке. Извлеки и выведи все элементы очереди, затем все элементы стека. Перед каждым именем очереди пиши "Queue: ", перед именем стека — "Stack: ".',
 input:'Порядок добавления в обе коллекции: Ali, Dana, Arman', expected:'Queue: Ali\nQueue: Dana\nQueue: Arman\nStack: Arman\nStack: Dana\nStack: Ali',
 hints:['Очередь работает FIFO: первым пришёл — первым вышел. Стек работает LIFO: последний пришёл — первым вышел.','Для очереди используй offer и poll. Для стека — push и pop.','Пока коллекция не пустая, извлекай следующий элемент нужным методом. У очереди и стека должны быть разные объекты.'],
 solution:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        Deque<String> queue = new ArrayDeque<>();
        Deque<String> stack = new ArrayDeque<>();
        for (String name : new String[]{"Ali", "Dana", "Arman"}) {
            queue.offer(name);
            stack.push(name);
        }
        while (!queue.isEmpty()) {
            System.out.println("Queue: " + queue.poll());
        }
        while (!stack.isEmpty()) {
            System.out.println("Stack: " + stack.pop());
        }
    }
}`,
 explanation:'offer добавляет в конец, poll извлекает из начала: получается очередь. push добавляет в начало, pop извлекает из начала: получается стек. Deque поддерживает оба режима, конкретное поведение задают выбранные операции.',
 pitfalls:['push вместе с pop даёт стек, даже если переменная названа queue.','pop на пустой коллекции выбросит исключение.','ArrayDeque не допускает null.'],
 checks:['Очередь выводит исходный порядок.','Стек выводит обратный порядок.','Перед каждым извлечением проверяется наличие элементов.'],
 test:{files:{},stdin:'',stdout:'Queue: Ali\nQueue: Dana\nQueue: Arman\nStack: Arman\nStack: Dana\nStack: Ali\n',outputFiles:{}}
},
{
 id:'p74', topic:'collections', title:'Кто посещает оба кружка', level:2, minutes:15,
 prompt:'Первый кружок: Ali, Dana, Arman, Ali. Второй: Bek, Arman, Ali. Найди общих участников без повторов. Выведи их в порядке первого появления в первом кружке. Исходные списки менять нельзя. Используй множества.',
 input:'Первый: Ali, Dana, Arman, Ali\nВторой: Bek, Arman, Ali', expected:'Ali\nArman',
 hints:['Нужна операция пересечения множеств.','LinkedHashSet сохранит порядок первого списка, а retainAll оставит только общие элементы.','Создай новое множество из первого списка и примени к нему retainAll для второго. Оригинальные списки не меняются.'],
 solution:`import java.util.*;
public class Main {
    public static void main(String[] args) {
        List<String> first = Arrays.asList("Ali", "Dana", "Arman", "Ali");
        List<String> second = Arrays.asList("Bek", "Arman", "Ali");
        Set<String> common = new LinkedHashSet<>(first);
        common.retainAll(new HashSet<>(second));
        for (String name : common) {
            System.out.println(name);
        }
    }
}`,
 explanation:'Новое LinkedHashSet убирает дубликаты первого списка и запоминает порядок. retainAll изменяет только это новое множество: остаются элементы, присутствующие во втором кружке.',
 pitfalls:['addAll объединяет множества, а не пересекает их.','HashSet для результата не обещает нужного порядка.','retainAll изменяет коллекцию, на которой его вызывают.'],
 checks:['Ali выводится только один раз.','Bek и Dana в результате отсутствуют.','Первым идёт Ali, затем Arman.'],
 test:{files:{},stdin:'',stdout:'Ali\nArman\n',outputFiles:{}}
},
{
 id:'p75', topic:'oop', title:'Объект с проверкой в конструкторе', level:2, minutes:18,
 prompt:'Создай класс Student с private final полями name и age. Конструктор запрещает null и пустое после trim имя, а также возраст вне диапазона 0–120: выбрасывает IllegalArgumentException("Неверные данные"). Имя сохраняется без пробелов по краям. Добавь getters. В main создай студента " Ali ", 19 и выведи имя и возраст. Затем попробуй создать Dana, -2; перехвати ошибку и выведи её сообщение.',
 input:'" Ali ", 19\n"Dana", -2', expected:'Ali 19\nНеверные данные',
 hints:['Проверки конструктора выполняются до присваивания полям.','Для имени сначала проверь null, затем trim().isEmpty(); оператор || выполняет короткое замыкание.','После проверки присвой this.name = name.trim() и this.age = age. Ошибочный вызов конструктора помести в try/catch.'],
 solution:`class Student {
    private final String name;
    private final int age;
    Student(String name, int age) {
        if (name == null || name.trim().isEmpty() || age < 0 || age > 120) {
            throw new IllegalArgumentException("Неверные данные");
        }
        this.name = name.trim();
        this.age = age;
    }
    public String getName() { return name; }
    public int getAge() { return age; }
}
public class Main {
    public static void main(String[] args) {
        Student student = new Student(" Ali ", 19);
        System.out.println(student.getName() + " " + student.getAge());
        try {
            new Student("Dana", -2);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
 explanation:'Успешно созданный объект сразу содержит корректные данные. private закрывает прямой доступ к полям, final запрещает их повторное присваивание. Если конструктор выбросил исключение, вызов new не возвращает готовый объект.',
 pitfalls:['name.trim() до проверки null может вызвать NullPointerException.','Конструктор не имеет возвращаемого типа, даже void.','Нельзя проверить данные только в main: другие вызовы конструктора тоже должны быть защищены.'],
 checks:['Пробелы вокруг Ali удалены.','Возраст -2 вызывает предусмотренную ошибку.','Поля закрытые, чтение идёт через getters.'],
 test:{files:{},stdin:'',stdout:'Ali 19\nНеверные данные\n',outputFiles:{}}
},
{
 id:'p76', topic:'oop', title:'Разные скидки через один интерфейс', level:2, minutes:20,
 prompt:'Создай интерфейс Discount с методом int apply(int price). Реализация NoDiscount возвращает исходную цену, StudentDiscount уменьшает её на 20%. В main создай массив Discount[] с этими двумя объектами и одним циклом выведи стоимость для цены 1000. Для этого упражнения цена неотрицательна и кратна 100; результат помещается в int. Не проверяй конкретные классы внутри цикла.',
 input:'Цена: 1000\nNoDiscount, StudentDiscount', expected:'1000\n800',
 hints:['Оба класса реализуют один контракт: принять цену и вернуть новую.','Метод реализации интерфейса должен быть public; используй @Override.','Перебирай переменные типа Discount и вызывай apply(1000). Нужная реализация выбирается по объекту.'],
 solution:`interface Discount {
    int apply(int price);
}
class NoDiscount implements Discount {
    @Override
    public int apply(int price) { return price; }
}
class StudentDiscount implements Discount {
    @Override
    public int apply(int price) { return price / 100 * 80; }
}
public class Main {
    public static void main(String[] args) {
        Discount[] discounts = {new NoDiscount(), new StudentDiscount()};
        for (Discount discount : discounts) {
            System.out.println(discount.apply(1000));
        }
    }
}`,
 explanation:'Цикл знает только интерфейс Discount. Каждый объект сам определяет вычисление. Это позволяет добавить ещё один вид скидки без изменения цикла. Деление на 100 допустимо здесь благодаря условию о кратности цены.',
 pitfalls:['Без public реализация метода интерфейса не скомпилируется.','Проверки instanceof в цикле здесь избыточны.','Целочисленная формула с ранним делением требует оговорённой кратности цены.'],
 checks:['Два объекта хранятся в массиве типа интерфейса.','Цикл не проверяет названия конкретных классов.','Обе цены вычисляются вызовом apply.'],
 test:{files:{},stdin:'',stdout:'1000\n800\n',outputFiles:{}}
},
{
 id:'p77', topic:'oop', title:'Общий отчёт и разный расчёт зарплаты', level:3, minutes:22,
 prompt:'Создай abstract class Employee. Он хранит имя, объявляет abstract int salary() и содержит final метод printReport(), выводящий имя и salary() через пробел. FixedEmployee получает фиксированный оклад, HourlyEmployee — часы и ставку, зарплата равна их произведению. В main через Employee[] выведи отчёты для Ali с окладом 100000 и Dana с 80 часами по 1500. Все значения корректны и помещаются в int.',
 input:'Ali: оклад 100000\nDana: 80 часов, ставка 1500', expected:'Ali 100000\nDana 120000',
 hints:['Общее форматирование отчёта остаётся в базовом классе. Меняется только salary().','Конструкторы наследников вызывают super(name).','printReport вызывает переопределённый salary() для текущего объекта; final запрещает наследнику менять сам printReport.'],
 solution:`abstract class Employee {
    private final String name;
    Employee(String name) { this.name = name; }
    public abstract int salary();
    public final void printReport() {
        System.out.println(name + " " + salary());
    }
}
class FixedEmployee extends Employee {
    private final int amount;
    FixedEmployee(String name, int amount) {
        super(name);
        this.amount = amount;
    }
    @Override public int salary() { return amount; }
}
class HourlyEmployee extends Employee {
    private final int hours;
    private final int rate;
    HourlyEmployee(String name, int hours, int rate) {
        super(name);
        this.hours = hours;
        this.rate = rate;
    }
    @Override public int salary() { return hours * rate; }
}
public class Main {
    public static void main(String[] args) {
        Employee[] employees = {new FixedEmployee("Ali", 100000),
                                new HourlyEmployee("Dana", 80, 1500)};
        for (Employee employee : employees) employee.printReport();
    }
}`,
 explanation:'Базовый метод задаёт последовательность действий: получить зарплату и напечатать отчёт. Конкретное вычисление делегировано salary(). final у printReport не мешает ему вызывать переопределённые методы.',
 pitfalls:['Нельзя создавать new Employee, потому что класс абстрактный.','Поля наследников должны быть инициализированы конструкторами.','Общий код печати не нужно копировать в оба наследника.'],
 checks:['Формат вывода определён только в Employee.','salary переопределён в обоих классах.','Dana получает 120000.'],
 test:{files:{},stdin:'',stdout:'Ali 100000\nDana 120000\n',outputFiles:{}}
},
{
 id:'p78', topic:'oop', title:'Библиотека состоит из книг', level:3, minutes:25,
 prompt:'Создай Book с названием и состоянием выдачи. Метод borrow() возвращает true при первой выдаче, при повторной — false. Library хранит закрытый список Book, имеет addBook(Book) и boolean borrow(String title). Последний метод ищет книгу по названию и пытается выдать её; если книги нет, возвращает false. Названия уникальны. Добавь Java и Algorithms. Выведи результаты выдачи Java, повторной Java и Missing. Library не должна наследоваться от Book.',
 input:'Книги: Java, Algorithms\nЗапросы: Java, Java, Missing', expected:'true\nfalse\nfalse',
 hints:['Композиция означает «библиотека содержит книги», а не «библиотека является книгой».','В Book достаточно private boolean borrowed. При успехе он становится true.','Library перебирает книги, сравнивает title через equals и вызывает borrow найденной книги.'],
 solution:`import java.util.*;
class Book {
    private final String title;
    private boolean borrowed;
    Book(String title) { this.title = title; }
    public String getTitle() { return title; }
    public boolean borrow() {
        if (borrowed) return false;
        borrowed = true;
        return true;
    }
}
class Library {
    private final List<Book> books = new ArrayList<>();
    public void addBook(Book book) { books.add(book); }
    public boolean borrow(String title) {
        for (Book book : books) {
            if (book.getTitle().equals(title)) return book.borrow();
        }
        return false;
    }
}
public class Main {
    public static void main(String[] args) {
        Library library = new Library();
        library.addBook(new Book("Java"));
        library.addBook(new Book("Algorithms"));
        System.out.println(library.borrow("Java"));
        System.out.println(library.borrow("Java"));
        System.out.println(library.borrow("Missing"));
    }
}`,
 explanation:'Library управляет коллекцией объектов Book. Каждая книга хранит собственное состояние, поэтому первая выдача меняет результат следующего вызова. Поиск библиотеки и правила выдачи книги разделены между методами.',
 pitfalls:['Создание новой Book при каждом запросе потеряет состояние выдачи.','Сравнение названий через == не проверяет содержимое текста.','false о ненайденной книге нужно вернуть после обхода всех книг.'],
 checks:['Повторная выдача той же книги не проходит.','Отсутствующая книга даёт false.','Список книг закрыт, Library не extends Book.'],
 test:{files:{},stdin:'',stdout:'true\nfalse\nfalse\n',outputFiles:{}}
},
{
 id:'p79', topic:'oop', title:'Один студент — один id', level:3, minutes:25, tags:['challenge'],
 prompt:'Создай final class Student с неизменяемыми полями int id и String name. Два студента считаются равными только по id. Переопредели equals(Object) и hashCode согласованно. В LinkedHashSet добавь Student(1,"Ali"), Student(2,"Dana"), Student(1,"Alik"). Выведи размер набора и всех оставшихся студентов как id имя в порядке добавления. При повторном id должен остаться первый объект.',
 input:'1 Ali\n2 Dana\n1 Alik', expected:'2\n1 Ali\n2 Dana',
 hints:['HashSet и LinkedHashSet используют вместе equals и hashCode.','equals должен обработать сравнение с самим собой, null и объектом другого класса.','Если равенство зависит только от id, hashCode тоже вычисляется только по id. add равного объекта не заменяет уже хранящийся.'],
 solution:`import java.util.*;
final class Student {
    private final int id;
    private final String name;
    Student(int id, String name) { this.id = id; this.name = name; }
    @Override
    public boolean equals(Object other) {
        if (this == other) return true;
        if (!(other instanceof Student)) return false;
        Student student = (Student) other;
        return id == student.id;
    }
    @Override public int hashCode() { return Integer.hashCode(id); }
    @Override public String toString() { return id + " " + name; }
}
public class Main {
    public static void main(String[] args) {
        Set<Student> students = new LinkedHashSet<>();
        students.add(new Student(1, "Ali"));
        students.add(new Student(2, "Dana"));
        students.add(new Student(1, "Alik"));
        System.out.println(students.size());
        for (Student student : students) System.out.println(student);
    }
}`,
 explanation:'У объектов с id=1 одинаковые equals и hashCode, поэтому третий add не меняет набор. Имя не участвует в равенстве: сохранён первый объект Ali. Неизменяемый id не позволит нарушить поиск по хешу после добавления.',
 pitfalls:['equals(Student) перегружает метод, а нужен equals(Object).','Имя нельзя включать в hashCode, если equals сравнивает только id.','HashSet не гарантирует порядок; условие требует LinkedHashSet.'],
 checks:['Размер набора равен 2.','У id=1 осталось имя Ali.','equals(null) возвращает false, а не выбрасывает исключение.'],
 test:{files:{},stdin:'',stdout:'2\n1 Ali\n2 Dana\n',outputFiles:{}}
},
{
 id:'p80', topic:'oop', title:'Перегрузка выбирается раньше переопределения', level:3, minutes:25, tags:['challenge'],
 prompt:'Создай class Animal и class Cat extends Animal. В Printer объяви два public метода show(Animal) и show(Cat), печатающих "Printer Animal" и "Printer Cat". В LoudPrinter extends Printer переопредели оба метода: они печатают "Loud Animal" и "Loud Cat". В main объяви Printer p = new LoudPrinter(); Animal a = new Cat(); Cat c = new Cat();. Вызови p.show(a), p.show(c), p.show((Cat) a) в этом порядке. Напиши код и объясни, почему фактический Cat у a не выбирает перегрузку show(Cat) в первом вызове.',
 input:'Printer p = new LoudPrinter();\nAnimal a = new Cat();\nCat c = new Cat();', expected:'Loud Animal\nLoud Cat\nLoud Cat',
 hints:['Сначала компилятор выбирает сигнатуру по объявленным типам выражений.','Затем для выбранного метода экземпляра используется переопределение по фактическому классу объекта p.','У a объявленный тип Animal, у c и выражения (Cat) a — Cat. Во всех трёх случаях объект p имеет класс LoudPrinter.'],
 solution:`class Animal { }
class Cat extends Animal { }
class Printer {
    public void show(Animal animal) { System.out.println("Printer Animal"); }
    public void show(Cat cat) { System.out.println("Printer Cat"); }
}
class LoudPrinter extends Printer {
    @Override public void show(Animal animal) { System.out.println("Loud Animal"); }
    @Override public void show(Cat cat) { System.out.println("Loud Cat"); }
}
public class Main {
    public static void main(String[] args) {
        Printer p = new LoudPrinter();
        Animal a = new Cat();
        Cat c = new Cat();
        p.show(a);
        p.show(c);
        p.show((Cat) a);
    }
}`,
 explanation:'Первый этап — выбор перегрузки: show(Animal) для a, show(Cat) для c и приведения (Cat) a. Второй этап — выбор переопределённой реализации: объект p относится к LoudPrinter, поэтому выполняются его методы. Приведение безопасно здесь, потому что a действительно ссылается на Cat.',
 pitfalls:['Фактический тип аргумента не переключает перегрузку во время выполнения.','Статические методы не дают такой динамической диспетчеризации.','Приведение к Cat вызовет ClassCastException, если объект на деле не Cat.'],
 checks:['Первый вызов печатает Loud Animal.','Оба последующих вызова печатают Loud Cat.','Объяснены отдельно выбор сигнатуры и выбор реализации.'],
 test:{files:{},stdin:'',stdout:'Loud Animal\nLoud Cat\nLoud Cat\n',outputFiles:{}}
}
];
window.PRACTICE.push(...exercises);
})();

'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');

const expectedIds = [
  'strings', 'file-flow', 'exceptions', 'oop', 'lambdas', 'collections',
  'advanced-files', 'annotations', 'weka', 'charts', 'decision-tree',
  'neuron', 'training', 'dl4j'
];
const expectedTickets = [5, 8, 13, 23, 30, 31, 32, 33, 35, 36];
const topicIds = new Set(['strings', 'files', 'exceptions', 'oop', 'collections', 'weka', 'neural']);
const dist = path.resolve(__dirname, '..', 'dist');

function object(value, label) {
  assert(value && typeof value === 'object' && !Array.isArray(value), label + ': expected object');
}

function text(value, label) {
  assert(typeof value === 'string' && value.trim().length > 0, label + ': expected nonempty text');
}

function array(value, label) {
  assert(Array.isArray(value) && value.length > 0, label + ': expected nonempty array');
}

// Validate every translated leaf, including optional step output and traces.
function textTree(value, label) {
  if (typeof value === 'string') return text(value, label);
  if (Array.isArray(value)) {
    array(value, label);
    value.forEach((item, i) => textTree(item, label + '[' + i + ']'));
    return;
  }
  object(value, label);
  assert(Object.keys(value).length, label + ': empty object');
  for (const [key, item] of Object.entries(value)) textTree(item, label + '.' + key);
}

function sameShape(left, right, label) {
  assert.equal(Array.isArray(left), Array.isArray(right), label + ': array type differs');
  assert.equal(typeof left, typeof right, label + ': field type differs');
  if (typeof left === 'string') return;
  if (Array.isArray(left)) {
    assert.equal(left.length, right.length, label + ': array length differs');
    left.forEach((item, i) => sameShape(item, right[i], label + '[' + i + ']'));
    return;
  }
  object(left, label + ' ru');
  object(right, label + ' kk');
  assert.deepEqual(Object.keys(left).sort(), Object.keys(right).sort(), label + ': fields differ');
  for (const key of Object.keys(left)) sameShape(left[key], right[key], label + '.' + key);
}

function checkLocalizedUnit(value, label) {
  object(value, label);
  for (const key of ['title', 'goal', 'why']) text(value[key], label + '.' + key);
  array(value.terms, label + '.terms');
  value.terms.forEach((term, i) => {
    object(term, label + '.terms[' + i + ']');
    text(term.word, label + '.terms[' + i + '].word');
    text(term.meaning, label + '.terms[' + i + '].meaning');
  });
  array(value.steps, label + '.steps');
  value.steps.forEach((step, i) => {
    object(step, label + '.steps[' + i + ']');
    text(step.title, label + '.steps[' + i + '].title');
    text(step.text, label + '.steps[' + i + '].text');
    if (step.trace !== undefined) {
      array(step.trace, label + '.steps[' + i + '].trace');
      step.trace.forEach((line, j) => text(line, label + '.steps[' + i + '].trace[' + j + ']'));
    }
  });
  object(value.recall, label + '.recall');
  for (const key of ['question', 'answer']) text(value.recall[key], label + '.recall.' + key);
  object(value.practice, label + '.practice');
  for (const key of ['prompt', 'hint', 'solution', 'explanation']) text(value.practice[key], label + '.practice.' + key);
  if (value.practice.language !== undefined) {
    assert(['java', 'text'].includes(value.practice.language), label + '.practice.language: expected java or text');
  }
  textTree(value, label);
}

function safePath(root, filename, label) {
  text(filename, label);
  assert(!path.isAbsolute(filename) && !path.win32.isAbsolute(filename), label + ': absolute path forbidden');
  const resolved = path.resolve(root, filename.replace(/[\\/]/g, path.sep));
  const relative = path.relative(root, resolved);
  assert(relative && relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative), label + ': path escapes test folder');
  return resolved;
}

function checkFixture(test, label) {
  object(test, label);
  for (const key of ['stdin', 'stdout']) assert.equal(typeof test[key], 'string', label + '.' + key + ': expected string');
  for (const key of ['files', 'outputFiles']) {
    object(test[key], label + '.' + key);
    for (const [name, body] of Object.entries(test[key])) {
      const resolved = safePath(path.join(os.tmpdir(), 'java-guide-fixture-check'), name, label + '.' + key + '.' + name);
      assert.notEqual(path.basename(resolved).toLowerCase(), 'main.java', label + ': fixtures cannot replace the solution');
      assert.equal(typeof body, 'string', label + '.' + key + '.' + name + ': expected text content');
    }
  }
}

function loadAndCheck() {
  const sandbox = {window: {}};
  vm.createContext(sandbox);
  for (const filename of ['guide-java.js', 'guide-ml.js', 'guide-tickets.js']) {
    const source = fs.readFileSync(path.join(dist, filename), 'utf8');
    vm.runInContext(source, sandbox, {filename, timeout: 5000});
  }
  // Move plain data to this realm so strict comparisons do not compare VM prototypes.
  const guide = JSON.parse(JSON.stringify(sandbox.window.EXAM_GUIDE));
  const tickets = JSON.parse(JSON.stringify(sandbox.window.EXAM_TICKETS));
  array(guide, 'EXAM_GUIDE');
  assert.equal(guide.length, expectedIds.length, 'Guide must contain all 14 units');
  assert.deepEqual(guide.map(x => x.id).sort(), [...expectedIds].sort(), 'Guide IDs must be unique and exactly match the planned route');

  for (const unit of guide) {
    const label = unit.id;
    assert(topicIds.has(unit.topic), label + ': unknown topic');
    assert(Number.isFinite(unit.minutes) && unit.minutes > 0, label + ': invalid minutes');
    array(unit.tickets, label + '.tickets');
    assert.equal(new Set(unit.tickets).size, unit.tickets.length, label + ': duplicate ticket references');
    assert(unit.tickets.every(id => expectedTickets.includes(id)), label + ': unknown ticket reference');
    checkLocalizedUnit(unit.ru, label + '.ru');
    checkLocalizedUnit(unit.kk, label + '.kk');
    sameShape(unit.ru, unit.kk, label + ' ru/kk');
    assert.equal(unit.ru.practice.language, unit.kk.practice.language, label + ': practice language differs');
    if (unit.ru.practice.language !== 'text') {
      assert.equal(unit.ru.practice.solution, unit.kk.practice.solution, label + ': Java solution was changed by translation');
      assert.equal(unit.ru.practice.expected, unit.kk.practice.expected, label + ': Java expected output was changed by translation');
      unit.ru.steps.forEach((step, i) => {
        assert.equal(step.code, unit.kk.steps[i].code, label + ': step ' + (i + 1) + ' code was changed by translation');
        if (step.code !== undefined) assert.equal(step.output, unit.kk.steps[i].output, label + ': step ' + (i + 1) + ' output was changed by translation');
      });
    }
    if (unit.test !== undefined) {
      assert.notEqual(unit.ru.practice.language, 'text', label + ': text answer cannot be compiled as Java');
      assert(/public\s+class\s+Main\b/.test(unit.ru.practice.solution), label + ': test requires public class Main');
      checkFixture(unit.test, label + '.test');
    }
  }

  array(tickets, 'EXAM_TICKETS');
  assert.equal(tickets.length, expectedTickets.length, 'Expected ten photographed tickets');
  assert.deepEqual(tickets.map(t => t.id).sort((a, b) => a - b), expectedTickets, 'Ticket IDs must be unique and complete');
  for (const ticket of tickets) {
    const label = 'ticket ' + ticket.id;
    for (const language of ['ru', 'kk']) {
      object(ticket[language], label + '.' + language);
      array(ticket[language].items, label + '.' + language + '.items');
      assert.equal(ticket[language].items.length, 3, label + ': expected two questions and one practice task');
      ticket[language].items.forEach((item, i) => {
        text(item.text, label + '.' + language + '.items[' + i + '].text');
        array(item.units, label + '.' + language + '.items[' + i + '].units');
        assert.equal(new Set(item.units).size, item.units.length, label + ': duplicate unit references');
        assert(item.units.every(id => expectedIds.includes(id)), label + ': unresolved unit reference');
      });
      if (ticket[language].note !== undefined) text(ticket[language].note, label + '.' + language + '.note');
    }
    sameShape(ticket.ru, ticket.kk, label + ' ru/kk');
    assert.deepEqual(ticket.ru.items.map(x => x.units), ticket.kk.items.map(x => x.units), label + ': translated unit mapping differs');
  }
  const incomplete = tickets.find(ticket => ticket.id === 36);
  text(incomplete.ru.note, 'ticket 36 Russian incomplete-source note');
  text(incomplete.kk.note, 'ticket 36 Kazakh incomplete-source note');
  console.log('PASS guide schema: 14 units, 10 tickets, Russian/Kazakh content and references');
  return guide;
}

function javaBinary(name) {
  if (!process.env.JAVA_HOME) return name;
  return path.join(process.env.JAVA_HOME, 'bin', name + (process.platform === 'win32' ? '.exe' : ''));
}

const normalize = value => String(value).replace(/\r\n/g, '\n').replace(/\n$/, '');

function verifyJava(guide) {
  const runnable = guide.filter(unit => unit.test !== undefined);
  assert(runnable.length > 0, 'No guide Java test metadata found');
  const tempParent = path.resolve(os.tmpdir());
  const temp = fs.mkdtempSync(path.join(tempParent, 'java-guide-check-'));
  try {
    for (const unit of runnable) {
      const dir = safePath(temp, unit.id, unit.id + ' test directory');
      fs.mkdirSync(dir);
      fs.writeFileSync(path.join(dir, 'Main.java'), unit.ru.practice.solution, 'utf8');
      for (const [name, body] of Object.entries(unit.test.files)) {
        const filename = safePath(dir, name, unit.id + ' input file');
        fs.mkdirSync(path.dirname(filename), {recursive: true});
        fs.writeFileSync(filename, body, 'utf8');
      }
      try {
        execFileSync(javaBinary('javac'), ['-encoding', 'UTF-8', '--release', '17', 'Main.java'], {
          cwd: dir, timeout: 20000, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']
        });
        const stdout = execFileSync(javaBinary('java'), [
          '-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8', 'Main'
        ], {cwd: dir, input: unit.test.stdin, encoding: 'utf8', timeout: 10000, stdio: ['pipe', 'pipe', 'pipe']});
        assert.equal(normalize(stdout), normalize(unit.test.stdout), unit.id + ': stdout differs');
        for (const [name, expected] of Object.entries(unit.test.outputFiles)) {
          const filename = safePath(dir, name, unit.id + ' output file');
          assert(fs.existsSync(filename), unit.id + ': missing output file ' + name);
          assert.equal(normalize(fs.readFileSync(filename, 'utf8')), normalize(expected), unit.id + ': output file differs: ' + name);
        }
      } catch (error) {
        const diagnostic = error.stderr ? String(error.stderr).trim() : error.message;
        throw new Error(unit.id + ': Java verification failed\n' + diagnostic, {cause: error});
      }
      console.log('PASS Java ' + unit.id);
    }
    console.log('Verified ' + runnable.length + ' guide Java solutions by compilation and execution.');
  } finally {
    // Verify the exact generated directory remains immediately below the intended temp parent.
    const resolved = path.resolve(temp);
    assert.equal(path.dirname(resolved), tempParent, 'Refusing cleanup outside the generated temp parent');
    assert(path.basename(resolved).startsWith('java-guide-check-'), 'Refusing cleanup of an unexpected directory');
    fs.rmSync(resolved, {recursive: true, force: true});
  }
}

try {
  const args = process.argv.slice(2);
  assert(args.every(arg => arg === '--java'), 'Usage: node scripts/check-guide.cjs [--java]');
  const guide = loadAndCheck();
  if (args.includes('--java')) verifyJava(guide);
} catch (error) {
  console.error('FAIL guide check: ' + error.message);
  process.exitCode = 1;
}

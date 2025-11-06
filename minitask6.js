// Minitask 6 (koda-b5-js6)

// Diberikan variabel dibawah ini:

// const data = { id: 1, meta: { author: 'Jane', tags: ['js','es6'] } };

// Buatlah baris kode yang bisa mengambil data id, author dan tag pertama menggunakan destructuring. (boleh langsung atau dicicil)

const data = { id: 1, meta: { author: 'Jane', tags: ['js', 'es6'] } };

const { id } = data;
console.log(id);

const { meta } = data;

const { author } = meta;
console.log(author);

const { tags } = meta;
const [oke] = tags;
console.log(oke);

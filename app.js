let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon', 'puedes'];
let tlds = ['.com', '.net', '.us', '.io', '.es'];

for (let i = 0; i < pronoun.length; i++) {
  for (let j = 0; j < adj.length; j++) {
    for (let k = 0; k < noun.length; k++) {
      for (let t = 0; t < tlds.length; t++) {
        const base = pronoun[i] + adj[j] + noun[k];
        const ext = tlds[t];

        console.log(base + ext);

        const extWord = ext.slice(1); 
        if (base.endsWith(extWord)) {
          const hackDomain = base.slice(0, base.length - extWord.length) + ext;
          console.log(hackDomain);
        }
      }
    }
  }
}

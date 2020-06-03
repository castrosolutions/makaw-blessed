const admin = require('firebase-admin');
const serviceAccount = require('./service-account.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();

getQuote().then((result) => {
  console.log(result.body);
  const obj = JSON.parse(result.body);
  const quouteData = {
    quoute: obj.quoute,
    author: obj.author,
  };
  return db
    .collection('sampleData')
    .doc('inspiration')
    .set(quouteData)
    .then(() => console.log('new qoute written to database'));
});

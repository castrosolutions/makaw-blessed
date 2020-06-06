import * as functions from 'firebase-functions';
import { google } from 'googleapis';

const ml = google.ml('v1');
const util = require('util');

export const predictSavings = functions
  .region('europe-west3')
  .https.onRequest(async (request, response) => {
    response.header('Access-Control-Allow-Origin', '*');
    response.header('Access-Control-Allow-Methods', 'GET, POST');
    response.header('Access-Control-Allow-Headers', 'Content-Type');
    response.header('Content-Type', 'application/json');

    if (request.method === 'OPTIONS') {
      response.status(204).send('');
      return;
    }

    const instances = request.body.instances;
    const modelName = `projects/makaw-3a1bf/models/user_savings`;

    const auth = new google.auth.GoogleAuth({
      keyFilename: './service-account.json',
      scopes: ['https://www.googleapis.com/auth/cloud-platform'],
    });
    console.log('authi', util.inspect(auth, false, null, true));

    const authClient = await auth.getClient();

    const mlRequestJson = {
      auth: authClient,
      name: modelName,
      requestBody: {
        instances,
      },
    } as any;

    ml.projects.predict(mlRequestJson, (error: any, result: any) => {
      if (error) {
        console.log(
          'Failed when calling the M.L model: ->',
          util.inspect(error, false, null, true)
        );
        response
          .status(400)
          .send(`Error ${util.inspect(error, false, null, true)}`);
      } else {
        response.status(200).send(JSON.stringify(result.data));
      }
    });
  });

// export const calculateScore = functions
//   .region('europe-west3')
//   .https.onRequest(async (request, response) => {
//     response.header('Access-Control-Allow-Origin', '*');
//     response.header('Access-Control-Allow-Methods', 'GET, POST');
//     response.header('Access-Control-Allow-Headers', 'Content-Type');
//     response.header('Content-Type', 'application/json');

//     if (request.method === 'OPTIONS') {
//       response.status(204).send('');
//       return;
//     }

//     const admin = require('firebase-admin');
//     const serviceAccount = require('./service-account.json');
//     admin.initializeApp({
//       credential: admin.credential.cert(serviceAccount),
//     });
//     const db = admin.firestore();

//     db
//     .collection('sampleData')
//     .doc('inspiration')
//   });

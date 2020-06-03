#!/usr/bin/env python
# coding: utf-8

# In[ ]:


get_ipython().system('pip install firebase-admin')


# In[ ]:


import firebase_admin
from firebase_admin import credentials
from firebase_admin import firestore


# In[ ]:


cred = credentials.Certificate('service-account.json')
app = firebase_admin.initialize_app(cred)
db = firestore.client()


# In[ ]:


users = db.collection('users')


# In[ ]:


docs = users.get()
data = []
for doc in docs:
    data.append(doc.to_dict())
    df = pd.DataFrame(data)
    
df.to_csv('users.csv', index=False)

#!/usr/bin/env python
# coding: utf-8

# <center><h1>Linear regression applied to people's savings </h1></center>

# <h2>Introduction</h2>

# <h3>Abstract</h3>

# <p><em>The goal of this program is to learn how people's savings evolve based on a series of features such as age, years of work experience or the city in which they live and be able to predict how these savings will be in the future.</em></p>
# <p>
#     <em>To achieve this, the linear regression model belonging to the machine learning supervised learning will be used.</em></p>
# <p><em>The comunication will be accomplished through a rest architecture.</em></p>

# <h3>A brief introduction for artificial intelligence</h3>

# <p>A very general <strong>definition of artificial intelligence&nbsp;</strong>can be: The creation of machines that can <strong>imitate intelligent behaviors.</strong> <strong>Imitating is not necessarily a cognitive process</strong>. For example we can program a robot that has a mechanical arm for the manufacture of a car. Apparently this performs an intelligent task. So we will have several fields within artificial intelligence:</p>
# <ul>
#   <li>Ability to perceive objects: Computer vision</li>
#   <li>Ability to move: Robotics</li>
#   <li>Ability to communicate: NLP (Natural language processing)</li>
#   <li><strong>Machine Learning: Ability to learn automatically, generate knowledge based on a set of experiences</strong>.</li>
# </ul>
# <p>Remembering the previous example: It is not the same to program a robot so that it can perform a task than to program it so that <strong>it learns to perform tasks</strong></p>
# <p>Within machine learning we have many categories such as supervised learning, unsupervised learning, reinforcement learning and feature learning... among others:</p>
# <p><strong>For this particular case, we will focus on supervised learning&nbsp;</strong>in which we discover the relationship between input and output variables, in other words, the model is provided with the result you want to obtain for a certain value and after showing many examples you can obtain results even for input data that is not have previously provided</p>
# <p>There are many techniques to make this done such as neural networks, decision trees, regression or bayesian networks</p>
# <p>For this particular case regression lineal is what is going to be used</p>

# <h2>Linear regression</h2>
# 

# <p><em>A linear regression is a linear approximation of a causal relationship between two or more variables.
#     </em></p>

# <h3><strong>What variables influence the amount of our savings?</strong></h3>

# <p>We can say that they influence:</p>
# <ul>
#   <li>Years old</li>
#   <li>The city of residence</li>
#   <li>Proffession</li>
#   <li>Gender</li>
# </ul>
# <p>We can quantify these relationships and many others using regression analysis. </p>

# <h3>How it works the linear regression</h3>

# <p>We have:</p>
# <ul>
#   <li><strong>A dependant variable</strong>, labeled $Y$ (our savings)</li>
#   <li><strong>Independant variables </strong> $X_{1}$...$X_{n}$ (Studies,....,city). Usually called <strong>features</strong></li>
# </ul>
# <p><strong>Our goal is to predict how much money we can save in the future, in other words we want to predict the $Y$ variable depending on features which do not exist yet</strong></p>
# <p>$Y$ is going to be our target.&nbsp;</p>
# <p>$X_{1}$...$X_{n}$ are going to be our predictors</p>

# We need to find a function $f$ meeting $f(X_{1},...,X_{n}) = Y$

# <em>To have a regression, Y must depend on X in some way. Whenever there is a change in X, such change must translate to a change in Y.</em>

# <p>There are five basic steps when you’re implementing linear regression:</p>
# <ol>
#   <li>Import the packages and classes you need.</li>
#   <li>Provide data to work with and eventually do appropriate transformations.</li>
#   <li>Create a regression model and fit it with existing data.</li>
#   <li>Check the results of model fitting to know whether the model is satisfactory.</li>
#   <li>Apply the model for predictions.</li>
# </ol>

# <h4>Comunication problem</h4>

#  <p>This can be done locally by building a REST API (using HTTP Requests such us GET, POST, PUT, DELETE, HEAD, OPTIONS)</p>
#  <ol>
#     <li>Jupyter kernel gateway installation: <code>pip install jupyter_kernel_gateway</code></li>
#     <li>Kernel gateway generation: <code>jupyter kernelgateway --generate-config </code></li>
#     <li>Prepare the responses defining an endpoint: You can see them throught this file: <code># GET /resource</code> </li>
#     <li>Kernel reset </li>
#     <li>Launch the service with your CLI <code>jupyter kernelgateway --KernelGatewayApp.api='kernel_gateway.note
# book_http' --KernelGatewayApp.seed_uri='./yourfile.ipynb --port 9090'</code></li>
# </ol>

# <p>Other way is by using a Jupyter Notebok in the cloud, and deploy it on Google Cloud to make API calls. We'll see later in this notebook the steps to achive it </p>

# <h2>Getting started</h2>

# <h4>1. Import the packages and classes needed</h4>

# In[78]:


import requests
import json
import math


# In[79]:


import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

from numpy import int64
from numpy import float64


# <h4>2. Provide the data to work</h4>

# In[80]:


# Load the people dataset
myDataset = pd.read_csv('dataset.csv',encoding='utf-8')


# <p>We need to split the dataset into <strong>features</strong> and the <strong> target variable </strong>. Features give us quantitative information about the data and the target variable will be the variable we want to predict</p>

# <p>First problem: We need quantitative variables to the linear regression but we have here categories/strings such us the gender, civil state or city</p>

# <p>We are allowed to make a linear regression even if we have categorical features. The only thing we have to do is parse this features to numbers. We can follow some patterns using libraries or define our own rules.</p>

# In[81]:


# Watch da dataset
myDataset.head()


# In[82]:


# How many rows and cols has our dataset
myDataset.shape


# <p>Once we have the formated data we are ready to define the features (regressors) and the target we want to predict</p>

# In[83]:


# Target variable definition
savings = myDataset['Savings']


# In[84]:


# Features definition
features = myDataset.drop('Savings', axis = 1)


# <h4>Statistics calculation</h4>

# In[85]:


# Minimum saving of the data
minimum_savings = np.amin(savings)
print (minimum_savings)


# In[86]:


# Maximum saving of the data
maximum_savings = np.amax(savings)
print (maximum_savings)


# In[87]:


# Mean saving of the data
mean_savings = np.mean(savings)
print (mean_savings)


# In[88]:


# Median saving of the data
median_savings = np.median(savings)
print(median_savings)


# In[89]:


# Standard deviation of saving of the data
std_savings = np.std(savings)
print(std_savings)


# In[90]:


myDataset['Savings'].hist()


# In[91]:


myDataset.describe()


# <p>In order to perform some operations we can format the features and the target into numpy arrays</p>

# In[92]:


# Relationship among variables
# So we can see the trends
X = np.array(myDataset['Age'])
Y = np.array(savings)
plt.scatter(X,Y, alpha=0.3)
plt.show()


# In[93]:


X = np.array(myDataset['City'])
plt.scatter(X,Y,alpha=0.3)
plt.show()


# <p><em>By visualizting this, we can jump into conclussions, like the more years of experience the more it is saved. Or the more children you have the less you save</em></p>

# <h4>3. Regression model creation and fitting it with existing data</h4>
# 

# <p>Scikit-learn is one of the most used library of traditional Machine Learning</p>

# <p>Now is required to split the dataset into training and testing subserts. Also we need to shuffle the data into a random order to remove any bias in the ordering of the dataset</p>
# <p>At the end we will have data splitted in: <ul><li>Training data</li><li>Testing data</li></ul></p>
# 

# In[94]:


from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(features, savings, test_size=0.2, random_state = 50)


# In[95]:


print(len(features))
print(len(X_train))
print(len(X_test))


# <p>This splitting is done because we need to evaluate the model once it is created hence we can have these scenarios:
# <ul><li>Overfitting: This occurs when the model learns the existing data too well and it is not able to generalize on new data</li>
# <li>Underfitting: The model can't predict well because it is not able to capture the dependencies among data. This is a consequence of its own simplicity and a high bias and consequently fails to capture the pattern of the data.</li></ul></p>

# In[96]:


from sklearn.linear_model import Lasso
model = Lasso()


# In[97]:


model.fit(X_train,y_train)


# In[98]:


predicted = model.predict(X_test)


# In[99]:


predicted.shape


# In[100]:


import matplotlib.pyplot as plt
get_ipython().run_line_magic('matplotlib', 'inline')

plt.hist([predicted,y_test]);


# <p>The R2 score of a regression is one of the most common ways of understanding its predictive power. This the closer to 1 this, the better it is</p>
# <p>The values you can receive are from -infinity to 1. A negative R2 score is bad, since this indicates that the regression is worse than if we simply chose a fixed value as a prediction for all points, the average.</p>

# In[101]:


score = model.score(X_test,y_test)
score


# <p>A good R2 score is important for a regression. But it is not everything. In general, the scores must be complemented with visualizations of the data since a metric does not always manage to encode all the characteristics of a probability distribution. An example is as follows:</p>

# In[102]:


# Differences between predictions and actual values
residuals = y_test - predicted

plt.scatter(y_test,residuals)


# <p>We look for residual data not to be grouped in isolation but to be grouped in a homogeneous way</p>

# <p>In the next chart we will be looking for the errors in percentage </p>

# In[103]:


ap_residuals = np.abs(residuals) / y_test
plt.scatter(y_test,ap_residuals, alpha=0.3)


# <p>As we can see the errors have a very low relative error, since most are concentrated between 0 and 0.1 and the rest of the errors do not exceed 1</p>

# <h4>Cross validations</h4>

# In[104]:


from sklearn.model_selection import cross_val_score
scores = cross_val_score(Lasso(),features,savings,cv=5,scoring='r2')
scores.mean()


# In[105]:


Lasso().fit(X_train,y_train).score(X_test,y_test)


# <h4>Check other results</h4>

# In[106]:


print('intercept:', model.intercept_)


# In[107]:


print('Weights:', model.coef_)


# In[108]:


model.predict([[5,3,9,4,1,2,1]])


# <h3>Training using a Forest Model</h3>

# In[121]:


X_train, X_test, y_train, y_test = train_test_split(features, savings, test_size=0.33, random_state=50)

X_train.head()


# In[122]:


from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

forestmodel = RandomForestRegressor(max_depth=5, random_state=50, n_estimators=1200)
forestmodel.fit(features, savings)

preds = forestmodel.predict(X_test)

print("Model Mean Abosolute Error MAE {}".format(mean_absolute_error(y_test, preds)))


# In[123]:


from numpy.random import choice, randint


# In[124]:


randos = randint(-100, high=100, size=len(y_test))

print("Random Predictions MAE {}".format(mean_absolute_error(y_test, randos)))


# In[125]:


pd.DataFrame(data=[forestmodel.feature_importances_], columns=features.columns)


# <h2>Save the model/s to Firebase</h2>

# <h4>We need to save it in a Storage Bucket to so it can be picked up by ML Engine in the next step.</h4>

# In[143]:


from sklearn.externals import joblib
joblib.dump(forestmodel, 'forestmodel.joblib')


# In[144]:


joblib.dump(model, 'model.joblib')


# In[5]:


import sklearn
print('The scikit-learn version is {}.'.format(sklearn.__version__))

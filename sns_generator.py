
# citation, using the following libraries
# pandas used to load and work with the CSV data as a DataFrame
# seaborn for plotting library built on matplotlib
#



import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# dataset from CSV into a DataFrame.
df = pd.read_csv('data.csv')

# --- Histogram
########################################################################
# frequency distribution of Time_To_Live values
# autobins which is nice
plt.figure()
sns.histplot(df['Time_To_Live'])
plt.grid(True, which='both', linestyle='--', linewidth=0.6)

# labels
plt.xlabel("Time To Live")
plt.ylabel("Frequency")
plt.title("Distribution of Time To Live")

#save to file
plt.savefig('histogram.png')
plt.close()                    # neccessary to have multipel in this file

# --- Box Plot
# minimum whisker, Q1, median, Q3, and maximum whisker



plt.figure() # reset kind of



sns.boxplot(y=df['Header_Length'])
plt.grid(True, which='both', linestyle='--', linewidth=0.5)
plt.ylabel("Header Length")
plt.title("Distribution of Header Length")
plt.savefig('boxplot.png')
plt.close()




# - Strip Plot (similar to bar plot with jitter)

# full spread and density of Tot sizes
########################################################################
plt.figure()
sns.stripplot(y=df['Tot size'])
plt.grid(True, which='both', linestyle='--', linewidth=0.5)
plt.ylabel("Total Size")
plt.title("Distribution of Total Size")
plt.savefig('stripplot.png')
plt.close()













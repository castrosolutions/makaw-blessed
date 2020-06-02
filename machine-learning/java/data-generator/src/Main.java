import java.io.FileWriter;
import java.io.PrintWriter;
import java.lang.StringBuilder;

public class Main {


	public static void main(String[] args) {
		
		 double score = 0;
		 String scoreString;
		 StringBuilder builder = new StringBuilder();
		 StringBuilder features = new StringBuilder();
		 //For humans
		 builder.append("Studies,City,Age,Childs,CS,Gender,Bank,Savings\n");
		 //For the machine
		 features.append("Studies,City,Age,Childs,CS,Gender,Bank,Savings\n");

        for (int i = 0; i < Studies.getSize(); i++) {
        	for (int j = 0; j < Cities.getSize(); j++) {
        		for (int k = 0; k < Ages.getSize(); k++) {
        			for (int l = 0; l < Childs.getSize(); l++) {
        				for (int m = 0; m < CivilStatus.getSize(); m ++) {
        					for (int n = 0; n < Gender.getSize(); n++) {	
	        					for (int p = 0; p < Bank.getSize(); p++) {
	        						score = Studies.getWeights(i) + Cities.getWeights(j) + Ages.getWeights(k) + Childs.getWeights(l) +
	            							CivilStatus.getWeights(m) + Gender.getWeights(n) + Bank.getWeights(p);
	            					
	            					scoreString = String.format("%.2f", score);
	            					scoreString = scoreString.replace(",", ".");
	            					
	            					
	            					builder.append(Studies.getLabel(i) + "," +  Cities.getLabel(j) + "," + Ages.getLabel(k) +
	            								   "," + Childs.getLabel(l) + "," + CivilStatus.getLabel(m) + "," +
	            								   Gender.getLabel(n) + ","+ Bank.getLabel(p) + ","+ scoreString +  "\n");
	            					
	            					features.append(Studies.getId(i) + "," +  Cities.getId(j) + "," + Ages.getId(k) +
	     								   "," + Childs.getId(l) + "," + CivilStatus.getId(m) + "," +
	     								   Gender.getId(n) + ","+  Bank.getId(p) + ","+ scoreString +  "\n");
	            					score = 0;
	        					}
        					}
        			}
        		}
        	}
        }
     

	}
        // Dataset for humans
        String result = builder.toString();
        writeFile(result, "humanDataset.csv");
        // Dataset for machines
        String machineResult = features.toString();
        writeFile(machineResult, "dataset.csv");
	}
	
	private static void writeFile (String data, String nameFile) {
		FileWriter file = null;
        PrintWriter pw = null;
        try
        {
            file = new FileWriter(nameFile);
            pw = new PrintWriter(file);
            pw.print(data);


        } catch (Exception e) {
            e.printStackTrace();
        } finally {
           try {
           
           if (null != file)
              file.close();
           } catch (Exception e2) {
              e2.printStackTrace();
           }
        }
	}


}

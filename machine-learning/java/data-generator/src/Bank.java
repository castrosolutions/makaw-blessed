import java.util.Random;

public class Bank {
	private static String labels[]={"BBVA", "La Caixa", "ING", "KBC" ,"Rabbobank","Santander"};
	private static int id[]={0,1,2,3,4,5};
	
	public static String getLabel(int index) {
		return labels[index];
	}
	public static int getId(int index) {
		return id[index];
	}
	public static double getWeights(int index) {
		Random r = new Random();
		return r.nextInt((120 - 1) + 1) + 1;
	}
	
	public static int getSize () {
		return labels.length;
	}
}

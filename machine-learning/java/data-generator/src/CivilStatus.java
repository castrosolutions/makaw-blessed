
public class CivilStatus {
	private static String labels[]={"Divorced","Single", "Widower", "Married"};
	private static int id[]={0,1,2,3};
	private static double weights[] = {25.1, 50.2,  100.3, 200.4};
	
	public static String getLabel(int index) {
		return labels[index];
	}
	public static int getId(int index) {
		return id[index];
	}
	public static double getWeights(int index) {
		return weights[index];
	}
	
	public static int getSize () {
		return labels.length;
	}
}

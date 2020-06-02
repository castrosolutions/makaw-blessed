
public class Cities {
	private static String labels[]={"Salamanca","Valladolid", "Valencia", "Madrid", "Los Angeles", "New York", "Suiza"};
	private static int id[]={0,1,2,3,4,5,6};
	private static double weights[] = {68.56,95.04,120.91,170.3, 310.1, 313.7, 344 };
	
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

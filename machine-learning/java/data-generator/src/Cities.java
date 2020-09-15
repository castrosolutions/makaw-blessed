
public class Cities {
	private static String labels[]={"Salamanca", "Valencia", "Madrid", "Los Angeles", "New York", "Suiza"};
	private static int id[]={0,1,2,3,4,5,6};
	private static double weights[] = {68.56, 120.91, 270.3, 410.1, 513.7, 600 };
	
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

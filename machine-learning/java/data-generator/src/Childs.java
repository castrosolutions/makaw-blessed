
public class Childs {
	private static String labels[]={"0","1", "2", "3", "4"};
	private static int id[]={0, 1, 2, 3, 4};
	private static double weights[] = {400, 180, 100, 80, 50};
	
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

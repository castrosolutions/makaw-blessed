
public class Gender {
	private static String labels[]={"Female","Male", "Others"};
	private static int id[]={0, 1, 2};
	private static double weights[] = {50.4, 200.5, 50.6};
	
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

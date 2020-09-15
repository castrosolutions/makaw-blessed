
public class Gender {
	private static String labels[]={"Female","Male"};
	private static int id[]={0, 1};
	private static double weights[] = {200.4, 450.5};
	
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


public class Ages {
	private static String labels[]={"15-19","20-24", "25-29", "30-34","35-39", "40-44","45-49", "50-54", "55-59", "60-65"};
	private static int id[]={0,1,2,3,4,5,6,7,8,9};
	private static double weights[] = {158, 197, 264 , 317, 405, 505, 600, 620, 600, 400};
	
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

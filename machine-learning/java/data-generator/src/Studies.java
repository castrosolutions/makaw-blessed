
public class Studies {
	private static String labels[]={"Basics", "Medium degree", "High school", "Superior degree" ,"Career","Continous Learning"};
	private static int id[]={0,1,2,3,4,5};
	private static double weights[] = {12, 60, 150, 250,300, 550};
	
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

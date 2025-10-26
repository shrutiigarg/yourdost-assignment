import java.util.*;

public class SecondLargest {
    public static int findSecondLargest(int[] nums) {
        if (nums == null || nums.length < 2) {
            return -1;
        }

        TreeSet<Integer> set = new TreeSet<>();
        for (int num : nums) {
            set.add(num);
        }

        if (set.size() < 2) {
            return -1; 
        }

    
        set.remove(set.last());
        return set.last();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int result = findSecondLargest(arr);
        System.out.println("Second largest unique number: " + result);

        sc.close();
    }
}

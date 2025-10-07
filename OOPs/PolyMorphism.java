public class PolyMorphism{
    public static void main(String args []){
Calculator cl=new Calculator();
cl.sum(2,5);
System.out.println(cl.sum((float)1.5,(float)2.5));
    }
}

class Calculator{
    int sum(int a, int b){
        return a+b;
    }

    float sum(float a,float b){
        return a +b;
    }
}
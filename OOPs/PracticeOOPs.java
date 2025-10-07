public class PracticeOOPs{

    public static void main(String args[]){
    Circle c=new Circle();
    c.display();

    }
}


public class Shape{
    protected void display(){
        System.out.println("Display-base");
    }
}

public class Circle extends Shape{
    protected void display(){
        System.out.println("display derived class");
    }
}

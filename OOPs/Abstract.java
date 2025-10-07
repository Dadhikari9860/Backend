public class Abstract{
    public static void main(String args[]){
        // Horse h=new Horse();
        
        // h.eat();
        // h.walk();

        // System.out.println(h.color);
    

        // Chicken c =new Chicken();
        // c.eat();
        // c.walk();

        Mustang m=new Mustang();
        


    }
}

abstract class Animal{
String color;
     Animal(){
System.out.println("animal constructor is called.....");
     }
    void eat(){
        System.out.println("animal eat");
    }

    abstract void walk();

}

class Horse extends Animal{
    void changeColor(){
        color ="dark brown";
    }

    Horse(){
        System.out.println("horse constructor is called...");
    }
    void walk (){
        System.out.println("walks on four legs");
    }
}

class Chicken extends Animal{

    void changeColor(){
        color="yellow";
    }
    void walk(){
        System.out.println("walk on 2 legs");
    }
}



class Mustang extends Horse{
    Mustang(){
        System.out.println("constructor is called");
    }
}
public class OverRiding{
    public static void main(String args[]){
        Deer dr= new Deer();
        dr.eat();
    }
}

class Animal{
    void eat(){
        System.out.println("eat anything");
    }


}


class Deer extends Animal{
    void eat(){
        System.out.println("eat grass");
    }
}
public class OOps{
    public static void main(String args[]){
    // pen p1=new pen();
    // p1.setColor("blue");
    // System.out.println(p1.getColor());

    // p1.setTip(23);
    // System.out.println(p1.getTip());

 
Student s1 = new Student();
s1.name="dinesh";
s1.roll=56;
s1.password="abcd";


s1.marks[0]=100;
s1.marks[1]=90;
s1.marks[2]=80;
Student s2 =new Student(s1);
s2.password="xyz";

s1.marks[2]=100;
for(int i=0;i<3;i++){
    System.out.println(s2.marks[i]);
}





// System.out.println(s1.name);



    }
  
}

 class pen {
   private String color;
    private int tip;

    String getColor(){
        return this.color;
    }

    int getTip(){
        return this.tip;
    }
    void setColor(String newColor){
        this.color=newColor;
    }

    void setTip(int tip){
       this.tip=tip;
    }
   }

   class Student{
    String name;
    int roll;
    String password;
int marks[];

//copy constructor Shallow copy constructor
    // Student (Student s1){
    //     marks=new int[3];
    //     this.name =s1.name;
    //     this.roll=s1.roll;
    //     this.marks=s1.marks;
    // }
Student(){
    marks=new int[3];
    System.out.println("hello  constructor");
}

    //dep copy constructor
Student (Student s1){
    marks=new int[3];
    this.name=s1.name;
    this.roll=s1.roll;
    for(int i=0;i<marks.length;i++){
this.marks[i]=s1.marks[i];
    }
}

    // Student(String name){
    //     this.name=name;
    
    // }
   }
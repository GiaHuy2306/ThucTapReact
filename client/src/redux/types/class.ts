export interface Class {
  id: number;
  classCode: string;        
  name: string;                
  studentIds: number[];  
  teacherIds: number[]; 
  status: "active" | "inactive";
}

export type ClassForm = Omit<Class, "id">;

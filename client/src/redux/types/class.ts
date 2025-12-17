export interface Class {
  id: number;
  classCode: string;        
  name: string;        
  grade: number;        
  homeroomTeacherId?: number; 
  studentIds: number[];  
  teacherIds: number[]; 
  status: "active" | "inactive";
}

export type ClassForm = Omit<Class, "id">;

export interface Product{
name:string;
description:string;
averageRating:number;
reviewCount:number;
createdAt:Date;
updatedAt:Date;
reviews:Review[];
}

export interface Review{
productId:string;
userEmail:string;
rating: number;
comment:string;
createdAt:Date;
updatedAt:Date;
}




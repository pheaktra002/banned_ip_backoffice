import { ApiLookUpTypes } from "src/auth/types";

export type MembershipType = {
    id: string;
    typeName: string;
    description: string;
    createdBy: string;
    createdAt: string;
    updatedBy: string;
    updatedAt: string;
    deletedAt: string;
    deletedBy: string;
}

export type CategoryPriceListType = {
    id: string;
    categoryName: string;
    description: string;
    membershipPrices: MembershipPriceField[];
    createdBy: string;
    createdAt: string;
    updatedBy: string;
    updatedAt: string;
    deletedAt: string;
    deletedBy: string;
}

export type ItemPriceListType = {
    id: string;
    refId: string;
    itemName: string;
    itemCategory: string;
    fullPrice: number;
    averageCost: number;
    membershipPrices: MembershipPriceField[];
    createdBy: string;
    createdAt: string;
    updatedBy: string;
    updatedAt: string;
    deletedAt: string;
    deletedBy: string;
}

export interface MembershipPriceField {
    membershipId: string;
    membershipName: string;
    price: number | string;
    discount: number | string;
}

export interface MembershipPriceFieldsProps {
    control: any;
    errors: any;
    setValue: any;
    membershipTypes: ApiLookUpTypes[];
}

export const defaultMembershipPrice: MembershipPriceField = {
    membershipId: '',
    membershipName: '',
    price: 0,
    discount: 0
};
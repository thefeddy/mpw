export class UserRO {
    id!: number;
    email!: string;
    joined!: Date;
    discord_id!: string;
    display_name?: string;
    deactivated?: boolean;
    superuser?: boolean;
    staff?: boolean;
    photo?: string;
    communities?: Array<object>;
}
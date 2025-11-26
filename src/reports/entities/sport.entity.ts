import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';


@Entity({ name: 'reports' })
export class ReportEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'int' })
    userID: number;

    @Column({ type: 'int' })
    affID: number;

    @Column({ type: 'varchar', length: 45 })
    ip: string;

    @Column({ type: 'varchar', length: 10 })
    currency: string;

    @Column({ type: 'int' })
    groupID: number;

    @Column({ type: 'varchar', length: 255 })
    domain: string;

    @Column({ type: 'varchar', length: 255 })
    subset: string;

    @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
    updatedAt: Date;

    // Store bet as a JSON string
    // @Column({ type: 'text' })
    // bet: string;

    @Column({ type: 'jsonb' })  // PostgreSQL preferred
    bet: any;


}
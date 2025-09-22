import 'reflect-metadata';
import { DataSource } from 'typeorm';
export declare function buildDataSource(options?: {
    synchronize?: boolean;
}): DataSource;

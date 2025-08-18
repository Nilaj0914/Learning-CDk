import * as cdk from 'aws-cdk-lib';
import {Construct} from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';
import { DeletionProtectionCheck } from 'aws-cdk-lib/aws-appconfig';

interface RDSStackProps extends cdk.StackProps{
    vpc: ec2.Vpc;
}

export class RDSStack extends cdk.Stack{
    constructor(scope: Construct, id: string, props: RDSStackProps){
        super(scope,id,props);

        // Create a new RDS instance
        const rdsInstance = new rds.DatabaseInstance(this, 'MyRDSInstance',{
            engine: rds.DatabaseInstanceEngine.mysql({
                version: rds.MysqlEngineVersion.VER_8_0_39
            }),
            vpc: props.vpc,
            vpcSubnets:{
                subnetGroupName: 'Database' // Use the 'Database' subnet group for RDS instances
            },
            deletionProtection: false, // Set to true for production environments
            instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MICRO),
            allocatedStorage: 20, // Minimum storage size
            maxAllocatedStorage: 30, // Maximum storage size
            multiAz: true, // Enable Multi-AZ for high availability


        })
        cdk.Tags.of(rdsInstance).add('Name', 'MyRDSInstance');

        // Output the RDS instance endpoint
        new cdk.CfnOutput(this, 'RDSInstanceEndpoint', {
            value: rdsInstance.dbInstanceEndpointAddress,
            description: 'RDS Instance Endpoint for MyRDSInstance'
        });
    }

    }
// This code defines an RDSStack class that creates an RDS instance in a specified VPC.
// The RDS instance is configured with MySQL engine version 8.0.39,
// deletion protection is disabled, and it uses T3 micro instance type.
// The RDS instance is placed in private isolated subnets and has Multi-AZ enabled for high availability.
// The code also outputs the RDS instance endpoint address for easy access. 
import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';

//props

interface EC2Stackprops extends cdk.StackProps{
    vpc: ec2.Vpc;
}

export class EC2Stack extends cdk.Stack{
    constructor(scope: Construct, id: string, props: EC2Stackprops){
        super(scope, id, props);

        let instancecount = 2;

        for(let i =0; i < instancecount; i++){
            const instance = new ec2.Instance(this, 'MyPrivateEC2instance-'+[i+1],{
        vpc: props.vpc,
        vpcSubnets:{
            subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
            availabilityZones: [props.vpc.availabilityZones[i]]
        },

        machineImage: new ec2.AmazonLinuxImage({
            generation: ec2.AmazonLinuxGeneration.AMAZON_LINUX_2,
        }),
        instanceType: ec2.InstanceType.of(ec2.InstanceClass.T2, ec2.InstanceSize.MICRO)
        }
    );

    cdk.Tags.of(instance).add('Name', 'MyPrivateEC2instance-'+[i+1]);

    }
}
}
// This code defines an EC2Stack class that creates multiple EC2 instances in a specified VPC.
// Each instance is placed in private isolated subnets and uses Amazon Linux 2 as the machine image.
// The instances are of T2 micro instance type, and the code also tags each instance with a unique name.
// The number of instances created is determined by the instancecount variable, which is set to 2 in this case.
// The instances are distributed across the availability zones of the VPC, ensuring high availability and fault tolerance.
// The code uses the AWS CDK to define the infrastructure as code, allowing for easy deployment and management of the EC2 instances.
// The instances can be used for various purposes, such as hosting applications, running services, or performing computations in a cloud environment.
// The code also ensures that the instances are created in a secure and isolated environment, adhering to best practices for cloud deployments.
// This setup is suitable for development, testing, or production environments where multiple EC2 instances are required for scalability and redundancy.
// The use of private isolated subnets enhances security by preventing direct access to the instances from the internet, while still allowing them to communicate with other resources within the VPC.
//// Overall, this code provides a flexible and scalable solution for deploying EC2 instances in a VPC, making it easier to manage and maintain cloud infrastructure.   
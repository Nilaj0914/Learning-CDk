#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { VpcCdkStack } from '../lib/vpc-cdk-stack';
import { EC2Stack } from '../lib/ec2-stack';
import { RDSStack } from '../lib/rds-stack';
const app = new cdk.App();
const vpcStack = new VpcCdkStack(app, 'VpcCdkStack', {
  
});

new EC2Stack(app, 'MyEC2Stack',{
  vpc: vpcStack.vpc// Pass the VPC created in VpcCdkStack to EC2Stack
})

new RDSStack(app,'MyRDSStack',{
  vpc: vpcStack.vpc // Pass the VPC created in VpcCdkStack to RDSStack
})

app.synth();

// This code initializes a CDK application and creates three stacks: VpcCdkStack, EC2Stack, and RDSStack.
// The VpcCdkStack creates a new VPC with specified subnet configurations.
// The EC2Stack creates EC2 instances in the VPC created by VpcCdkStack.
// The RDSStack creates an RDS instance in the same VPC.
// The VPC is passed as a property to both EC2Stack and RDSStack, ensuring that all resources are created within the same VPC.
// This setup allows for a cohesive infrastructure where EC2 instances and RDS instances can communicate securely within the same VPC.
// The app.synth() method synthesizes the CDK application, generating the necessary CloudFormation templates for deployment.
// This code is useful for deploying a complete infrastructure setup in AWS using the AWS CDK, allowing for easy management and scaling of resources.
// It demonstrates best practices for organizing and structuring CDK applications, making it easier to maintain and extend in the future.
// The use of separate stacks for VPC, EC2, and RDS allows for better modularity and reusability of code.
// Each stack can be deployed independently, enabling a more flexible deployment strategy.
// This approach also facilitates easier updates and changes to specific components of the infrastructure without affecting the entire application.
// Overall, this code provides a solid foundation for building scalable and secure applications on AWS using the CDK.
// It leverages the power of infrastructure as code (IaC) to automate the deployment and management of cloud resources, ensuring consistency and reliability across environments.
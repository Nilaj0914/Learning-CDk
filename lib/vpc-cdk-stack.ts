import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';


export class VpcCdkStack extends cdk.Stack {
  public readonly vpc: ec2.Vpc

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create a new VPC
    this.vpc = new ec2.Vpc(this, 'MyVPC',{
      maxAzs: 2,
      subnetConfiguration: [
        {
          name: 'Public',
          subnetType: ec2.SubnetType.PUBLIC,
          cidrMask: 24
        },
        {
          name: 'Private',
          subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
          cidrMask: 24
        },
        {
          name: 'Database',
          subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
          cidrMask: 24
        }
      ]
    })
    // Output the VPC ID
    new cdk.CfnOutput(this, 'VpcId',{
      value: this.vpc.vpcId,
      description: 'VPC ID'
    })
  }
}
// This code defines a VpcCdkStack class that creates a new VPC with three subnet configurations: Public, Private, and Database.
// The Public subnet is of type PUBLIC, while the Private and Database subnets are of type PRIVATE_ISOLATED.
// Each subnet has a CIDR mask of 24, allowing for a maximum  of 256 IP addresses in each subnet.
// The VPC is created with a maximum of 2 availability zones (AZs) for high availability.
// The code also outputs the VPC ID for easy reference.     

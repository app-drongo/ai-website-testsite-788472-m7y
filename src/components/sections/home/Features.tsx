'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Gauge, Users, Cloud, BarChart3 } from 'lucide-react';

const DEFAULT_FEATURES = {
  title: 'Enterprise-Grade Solutions',
  subtitle: 'Powerful technology that scales with your business needs',
  description:
    'Our comprehensive platform delivers cutting-edge tools designed for modern enterprises who demand reliability, performance, and measurable results.',
  features: [
    {
      id: 'performance',
      icon: 'Zap',
      title: 'Lightning Performance',
      description:
        'Optimized infrastructure delivers 99.9% uptime with sub-100ms response times across global regions.',
      badge: 'Core',
    },
    {
      id: 'security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA standards protect your data.',
      badge: 'Essential',
    },
    {
      id: 'scalability',
      icon: 'Gauge',
      title: 'Auto-Scaling',
      description:
        'Seamlessly handle traffic spikes from 1K to 1M+ users without manual intervention or downtime.',
      badge: 'Pro',
    },
    {
      id: 'collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Streamlined workflows and real-time collaboration tools keep your teams aligned and productive.',
      badge: 'Core',
    },
    {
      id: 'integration',
      icon: 'Cloud',
      title: 'Smart Integrations',
      description:
        'Connect with 200+ popular tools through our API-first architecture and pre-built connectors.',
      badge: 'Pro',
    },
    {
      id: 'analytics',
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Data-driven insights with customizable dashboards and automated reporting for better decisions.',
      badge: 'Essential',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      Gauge,
      Users,
      Cloud,
      BarChart3,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case 'Core':
        return 'default';
      case 'Pro':
        return 'secondary';
      case 'Essential':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-200 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-200">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant={getBadgeVariant(feature.badge)} className="text-xs font-medium">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted/50 text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <p className="text-lg">
              Ready to experience enterprise-grade performance?
              <span className="text-foreground font-medium ml-2">
                Join 10,000+ companies already scaling with our platform.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

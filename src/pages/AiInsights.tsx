import React, { useEffect, useState } from 'react';

import AppLayout from '@/components/Layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AiInsights = () => {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    fetch('/api/ai/insights')
      .then((res) => res.json())
      .then(setInsights);
  }, []);

  return (
    <AppLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">AI-Powered Insights</h1>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((insight) => (
            <Card key={insight.assetId} className="border-l-4 border-blue-500">
              <CardHeader>
                <CardTitle>{insight.assetName}</CardTitle>
              </CardHeader>
              <CardContent>
                <p><strong>Maintenance Risk:</strong> {insight.maintenanceRisk}</p>
                <p><strong>Trend:</strong> {insight.trend}</p>
                <p><strong>Prediction:</strong> {insight.prediction}</p>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </AppLayout>
  );
};

export default AiInsights;

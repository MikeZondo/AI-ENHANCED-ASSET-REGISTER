import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QrCode, Download, Scan } from "lucide-react";
import { generateAssetQRCode, downloadQRCode } from "@/utils/qrcode";
import { mockAssets } from "@/data/mockAssets";
import { useToast } from "@/hooks/use-toast";

const QRCodeGenerator = () => {
  const [selectedAsset, setSelectedAsset] = useState<string>("");
  const [qrCodeData, setQrCodeData] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateQR = async () => {
    if (!selectedAsset) {
      toast({
        title: "Asset Required",
        description: "Please select an asset to generate QR code.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const qrCode = await generateAssetQRCode(selectedAsset);
      setQrCodeData(qrCode);
      toast({
        title: "QR Code Generated",
        description: "QR code has been generated successfully.",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate QR code. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (qrCodeData) {
      const asset = mockAssets.find(a => a.id === selectedAsset);
      const filename = `${asset?.name || 'asset'}-qr-code.png`;
      downloadQRCode(qrCodeData, filename);
      toast({
        title: "Download Started",
        description: "QR code image has been downloaded.",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          QR Code Generator
        </CardTitle>
        <CardDescription>
          Generate QR codes for asset identification and tracking
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="asset-select">Select Asset</Label>
          <Select value={selectedAsset} onValueChange={setSelectedAsset}>
            <SelectTrigger>
              <SelectValue placeholder="Choose an asset" />
            </SelectTrigger>
            <SelectContent>
              {mockAssets.map((asset) => (
                <SelectItem key={asset.id} value={asset.id}>
                  {asset.name} ({asset.id})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={handleGenerateQR}
            disabled={!selectedAsset || isGenerating}
            className="flex-1"
          >
            {isGenerating ? "Generating..." : "Generate QR Code"}
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => {
              toast({
                title: "Scanner Coming Soon",
                description: "QR code scanner feature will be available soon.",
              });
            }}
          >
            <Scan className="h-4 w-4" />
          </Button>
        </div>

        {qrCodeData && (
          <div className="space-y-3">
            <div className="flex justify-center p-4 bg-white rounded-lg border">
              <img 
                src={qrCodeData} 
                alt="Generated QR Code" 
                className="max-w-full h-auto"
              />
            </div>
            <Button 
              onClick={handleDownload}
              variant="outline"
              className="w-full"
            >
              <Download className="h-4 w-4 mr-2" />
              Download QR Code
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QRCodeGenerator;
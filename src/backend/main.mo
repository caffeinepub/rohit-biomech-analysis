import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type VideoAnalysis = {
    id : Text;
    video : Storage.ExternalBlob;
    metadata : VideoMetadata;
    metrics : [MetricResult];
    creator : Principal;
  };

  module VideoAnalysis {
    public func compare(a : VideoAnalysis, b : VideoAnalysis) : Order.Order {
      Text.compare(a.id, b.id);
    };
  };

  type VideoMetadata = {
    title : Text;
    duration : Nat;
    fileSize : Nat;
  };

  type MetricResult = {
    metric : Text;
    value : Float;
  };

  type BowlingFormAnalysis = {};

  type BattingFormAnalysis = {};

  let analysisMap = Map.empty<Text, VideoAnalysis>();

  public shared ({ caller }) func uploadVideo(id : Text, video : Storage.ExternalBlob, metadata : VideoMetadata) : async () {
    if (analysisMap.containsKey(id)) { Runtime.trap("Video with this ID already exists") };
    let analysis : VideoAnalysis = {
      id;
      video;
      metadata;
      metrics = [];
      creator = caller;
    };
    analysisMap.add(id, analysis);
  };

  public query ({ caller }) func getVideoAnalysis(id : Text) : async VideoAnalysis {
    switch (analysisMap.get(id)) {
      case (null) { Runtime.trap("Video analysis does not exist") };
      case (?analysis) { analysis };
    };
  };

  public query ({ caller }) func getAllVideoAnalyses() : async [VideoAnalysis] {
    analysisMap.values().toArray().sort();
  };

  public query ({ caller }) func getUserVideoAnalyses(user : Principal) : async [VideoAnalysis] {
    analysisMap.filter(
      func(_id, analysis) {
        analysis.creator == user;
      }
    ).values().toArray();
  };
};
